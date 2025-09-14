from django.urls import path
from .views import LugarList , index

urlpatterns = [

    path('', index, name='home'),          # página web
    path('api/lugares/', LugarList.as_view(), name='api-lugares'),  # API
]

