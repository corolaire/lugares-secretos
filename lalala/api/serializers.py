from rest_framework import serializers

class LugarSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    nombre = serializers.CharField(max_length=100)
    descripcion = serializers.CharField(max_length=250)
    lat = serializers.FloatField()  # Cambiado de 'latitud' a 'lat'
    lon = serializers.FloatField()  # Cambiado de 'longitud' a 'lon'
    foto_url = serializers.CharField(required=False)
