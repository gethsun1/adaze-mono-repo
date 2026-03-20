from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import viewsets, permissions

from .models import Order, OrderItem
from .serializers import OrderSerializer
from products.models import Product

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(buyer=self.request.user)

    def perform_create(self, serializer):
        # Basic implementation: frontend should send a list of item IDs or similar
        # For simplicity, we'll assume the frontend sends 'items' data in the request
        items_data = self.request.data.get('items', [])
        total_price = 0
        order = serializer.save(buyer=self.request.user)
        
        for item in items_data:
            product = Product.objects.get(id=item['product'])
            price = product.price * item['quantity']
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=item['quantity'],
                price=product.price
            )
            total_price += price
        
        order.total_price = total_price
        order.save()

class OrderListView(APIView):
    def get(self, request):
        return Response({"message": "Orders App"})

