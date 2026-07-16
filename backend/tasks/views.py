from django.db.models import Q
from rest_framework import viewsets, permissions
from .models import Task
from .serializers import TaskSerializer


class IsOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner_id == request.user.id


class TaskViewSet(viewsets.ModelViewSet):
    """
    GET    /api/tasks       -> list current user's tasks (supports ?status=&priority=&search=)
    POST   /api/tasks       -> create a task
    GET    /api/tasks/:id   -> retrieve one task
    PUT    /api/tasks/:id   -> update a task
    PATCH  /api/tasks/:id   -> partial update (e.g. toggle status)
    DELETE /api/tasks/:id   -> delete a task
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        qs = Task.objects.filter(owner=self.request.user)

        status_param = self.request.query_params.get('status')
        if status_param in ('Pending', 'Completed'):
            qs = qs.filter(status=status_param)

        priority_param = self.request.query_params.get('priority')
        if priority_param in ('High', 'Medium', 'Low'):
            qs = qs.filter(priority=priority_param)

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(description__icontains=search))

        ordering = self.request.query_params.get('ordering')
        if ordering in ('due_date', '-due_date', 'priority', '-priority', 'created_at', '-created_at'):
            qs = qs.order_by(ordering)

        return qs

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
