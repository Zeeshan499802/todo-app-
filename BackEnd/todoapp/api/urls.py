
from django.urls import path
from . import views
urlpatterns = [
   path('TodoList/',views.Todo_List,name='Todo_List'),
   path('todoadd/',views.AddTodo,name='Add_Todo'),
   path('updateTodo/<int:pk>/update',views.Update_todo,name='update_todo'),
   path('deleteTodo/<int:pk>/delete/',views.Delete_todo,name='deleteTodoItem')
]
