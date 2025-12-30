from rest_framework import serializers, viewsets, permissions
from .models import Donation

class DonationSerializer(serializers.ModelSerializer):
    donor_username = serializers.ReadOnlyField(source='donor.username')

    class Meta:
        model = Donation
        fields = ['id', 'donor', 'donor_username', 'amount', 'project_name', 'type', 'status', 'date']
        read_only_fields = ['donor', 'date'] # Status handled by admin

class DonationViewSet(viewsets.ModelViewSet):
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Donors see their own, Admin sees all
        if user.role == 'ADMIN':
            return Donation.objects.all().order_by('-date')
        if user.role == 'DONOR':
            return Donation.objects.filter(donor=user).order_by('-date')
        return Donation.objects.none()

    def perform_create(self, serializer):
        serializer.save(donor=self.request.user)
