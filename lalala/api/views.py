from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import LugarSerializer

# por ahora simulamos con lista en memoria
lugares = []

# Vista para API
class LugarList(APIView):
    def get(self, request):
        return Response(lugares)

    def post(self, request):
        serializer = LugarSerializer(data=request.data)
        if serializer.is_valid():
            lugares.append(serializer.data)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Vista para página web
def index(request):
    return render(request, 'index.html', {'lugares': lugares})



# Create your views here.
