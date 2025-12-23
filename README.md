/* Pasos para correr la aplicacion */

1. Instalar lo siguiente

    * angular   version 11.1.4
    * Node js   version 12.22.12
    * npm       version 6.14.16

14. Correr el proyecto con el siguiente codigo para visualizar la pagina en la ruta http://localhost:4200/

    * ng serve -o



/* Paso utilizados en la creacion de la app */

1. Instalar 

    * angular   version 11.1.4
    * Node js   version 12.22.12
    * npm       version 6.14.16

2.  instalar angular material
    
    * ng add @angular/material

3.  Crear componente home

    *   ng g c home

4. Crear componenete service que consumira la api

    * ng g s service

5. Definir los Model a utilizar en app.module.ts

6. Incorporar el componente de Home en app-routing.model.ts

7. Definir la etiqueta <router-outlet> en el app.componet.html, donde se mostrara el Home

8. Crear Servicio que se va a consumir en api.service.ts, teneiendo encuenta el manejo de error por si llegase a fallar

    * Cabe aclarar que al momento solo se esta mostrando como mensaje en consola, la idea sera, tomar dicho error y mostrarlo en la pantalla con html utilizando algun componente de mensaje de error de Angular material.

9. Incluir la tabla, filtros, paginador, toogle en el componente home.componenet.ts

    * Se llama el sercio definido para el consumo de la api el cual devolvera la información necesaria para llenar la tabla

10. Crear el html en home.component.html

11. definir en el archivo home.component.ts los stilos que se utilizaran teniendo encuenta que la pagina quede responsive

12. Mostrar la información obtenida en el servicio

13. definir acciones del html en el ts de home y realizar el filtro, paginador y toogle.

14. correr el proyecto con el siguiente codigo para visualizar la pagina en la ruta http://localhost:4200/

    * ng serve -o