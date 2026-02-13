Proyecto: Manejo de asincronía y CRUD en JavaScript

Descripción general  
Este proyecto tiene como objetivo comprender y aplicar los principales mecanismos de asincronía en JavaScript, así como la implementación básica de operaciones CRUD. Se trabajó con callbacks, promises, async/await y operaciones CRUD aplicadas a ejercicios prácticos en el navegador.

Callbacks  
En esta parte del proyecto se implementaron funciones que reciben otras funciones como parámetros. Estas funciones se ejecutan una vez que una operación termina, permitiendo controlar el flujo del programa.

El objetivo principal fue entender cómo JavaScript maneja operaciones asíncronas y cómo ejecutar acciones dependiendo del resultado de una función. Se usaron callbacks para validar datos, realizar búsquedas y mostrar mensajes dependiendo del resultado.

Aunque los callbacks son funcionales, cuando se encadenan muchos pueden hacer que el código sea difícil de leer y mantener.

Promises  
Se implementaron promesas para representar operaciones que pueden completarse correctamente o fallar. Una promesa puede resolverse usando resolve o rechazarse usando reject.

En el proyecto se crearon promesas para validar datos, como verificar si una cadena termina en vocal. Si la condición se cumple, la promesa se resuelve; si no, se rechaza con un mensaje de error.

Las promises permiten escribir código más ordenado y evitar el problema de anidación excesiva que ocurre con los callbacks tradicionales.

Async y Await  
Se utilizaron funciones async y la palabra clave await para trabajar con promesas de forma más clara. Esto permite escribir código asíncrono con una sintaxis similar al código síncrono.

En los ejercicios se usó async/await para esperar el resultado de una promesa, como duplicar un número o procesar una validación antes de mostrar el resultado en pantalla.

Async/await mejora significativamente la legibilidad del código y facilita la depuración, siendo la forma recomendada de manejar asincronía en JavaScript moderno.

CRUD  
Se implementaron operaciones CRUD básicas que incluyen crear, leer, actualizar y eliminar datos. Estas operaciones se realizaron usando formularios HTML, arreglos en JavaScript y, en algunos casos, localStorage para almacenar la información de manera persistente.

El objetivo fue simular el funcionamiento básico de una aplicación real, permitiendo al usuario interactuar con los datos y observar los cambios en tiempo real.

DESTRUCTURING
Se creó un arreglo de objetos que representan los datos de un usuario, estos datos fueron imprimidos en pantalla con la ayuda de la destructuración de objetos en JavaScript.

El objetivo fue entender cómo se pueden extraer valores de un objeto y cómo se pueden utilizar estos valores en diferentes partes del código.

Conclusiones  
Los callbacks son la base de la asincronía en JavaScript, pero pueden volverse difíciles de manejar. Las promises ofrecen una mejor estructura y control del flujo asíncrono. Async/await simplifica aún más el uso de promises y mejora la legibilidad del código. El uso de CRUD permite integrar estos conceptos en escenarios prácticos y cercanos a aplicaciones reales. El uso de destructuring permite extraer valores de objetos y utilizarlos en diferentes partes del código.

Tecnologías utilizadas  
HTML  
JavaScript  
Bootstrap  
localStorage
