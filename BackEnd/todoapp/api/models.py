from django.db import models

# Create your models here.

class TodoApp(models.Model):
  name = models.CharField(max_length=100)
  completed = models.BooleanField(default=False)