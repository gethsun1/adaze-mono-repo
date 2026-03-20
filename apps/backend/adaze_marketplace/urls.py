from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to the Adaze Marketplace!")

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home, name='home'),
    path('api/users/', include('users.urls')),
    path('api/products/', include('products.urls')),
    path('api/orders/', include('orders.urls')),
    path('api/transporters/', include('transporters.urls')),
    path('api/storage/', include('storage.urls')),
    path('api/markets/', include('markets.urls')),
    path('i18n/', include('django.conf.urls.i18n')),
]

