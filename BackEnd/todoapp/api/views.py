from django.shortcuts import render
from .models import TodoApp
from .serializers import TodoSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
# Create your views here.

@api_view(['GET'])
def Todo_List(request):
  TodoList = TodoApp.objects.all()
  serializers = TodoSerializer(TodoList,many=True)
  return Response(serializers.data,status=status.HTTP_200_OK)


@api_view(['POST'])
def AddTodo(request):
  serializer = TodoSerializer(data=request.data)
  if serializer.is_valid():
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)
  return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def Update_todo(request,pk):
  try:
    todos = TodoApp.objects.get(pk=pk)
  except TodoApp.DoesNotExist:
    return Response(status=status.HTTP_404_NOT_FOUND)
  
  if 'completed' in request.data:
    todos.completed = request.data['completed']
    todos.save()
    serializers = TodoSerializer(todos)
    return Response(serializers.data)
  return Response(serializers.errors, status=status.HTTP_400_BAD_REQUEST)
    
@api_view(['DELETE'])
def Delete_todo(request,pk):
  try:
    todo = TodoApp.objects.get(pk=pk)
  except TodoApp.DoesNotExist:
    return Response(status=status.HTTP_404_NOT_FOUND)
  todo.delete()
  return Response(status=status.HTTP_204_NO_CONTENT)
    
