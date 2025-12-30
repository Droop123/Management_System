from rest_framework import serializers, viewsets, permissions, parsers, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.conf import settings
from .models import Complaint

class ComplaintSerializer(serializers.ModelSerializer):
    created_username = serializers.ReadOnlyField(source='created_by.username')

    class Meta:
        model = Complaint
        fields = ['id', 'title', 'description', 'category', 'status', 'created_by', 'created_username', 'created_at', 'location', 'image']
        read_only_fields = ['created_by', 'created_at']

class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.created_by == request.user or (request.user.is_authenticated and getattr(request.user, 'role', '') == 'ADMIN')

class IsAdminRole(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.role == 'ADMIN'

class ComplaintViewSet(viewsets.ModelViewSet):
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_permissions(self):
        if self.action == 'admin_delete':
            return [IsAdminRole()]
        if self.action in ['update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated(), IsOwnerOrReadOnly()]
        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Complaint.objects.all().order_by('-created_at')
        if user.role == 'USER':
            return Complaint.objects.filter(created_by=user).order_by('-created_at')
        return Complaint.objects.none()

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    @action(detail=True, methods=['post'])
    def admin_delete(self, request, pk=None):
        complaint = self.get_object()
        reason = request.data.get('reason')

        if not reason:
            return Response({'error': 'Reason is required'}, status=status.HTTP_400_BAD_REQUEST)

        complaint.delete()
        return Response({'message': 'Complaint deleted successfully'}, status=status.HTTP_200_OK)
