![alt text](image.png)

Esta imagen explica cómo **Node.js maneja múltiples tareas al mismo tiempo** sin bloquear el programa, gracias a algo llamado **modelo de eventos y asincronía**.

Imagina que Node.js es como un **barrista (barista) en un café muy ocupado**. Aquí te explico los conceptos de la imagen usando esa analogía:

### 1. El Call Stack (Pila de procesos)
Es el **barrista mismo**. Él solo puede hacer una cosa a la vez.
- Si un cliente le pide un café, el barrista lo hace.
- Si otro cliente pide algo, tiene que esperar a que termine el primero.
- En la imagen, esto es la columna verde. Es donde se ejecutan las instrucciones de tu código paso a paso.

### 2. Node APIs (Operaciones asíncronas)
A veces, el barrista necesita hacer algo que **le toma tiempo** y no quiere quedarse esperando parado ahí, bloqueando a los otros clientes. Por ejemplo, esperar a que la máquina de espresso haga el café o que el horno hornee un pan.
- En lugar de quedarse parado esperando (lo cual bloquearía el café), el barrista le dice a un **ayudante (Node APIs, columna azul)**: "Oye, haz este café y avísame cuando esté listo".
- Mientras el ayudante trabaja, el barrista sigue atendiendo a otros clientes.
- En tu código, esto pasa cuando usas funciones como `setTimeout`, leer un archivo, o pedir datos a una base de datos.

### 3. La Callback Queue (Cola de callbacks)
Cuando el ayudante termina el café (la operación asíncrona), no se lo entrega directamente al cliente. Lo coloca en una **cola de espera** (columna celeste).
- Es como una campanita que suena: "¡Café listo!".
- El café está listo, pero el barrista todavía está atendiendo a otro cliente. El café espera pacientemente en la cola.

### 4. El Event Loop (El ciclo de vida)
El **Event Loop** es como el **supervisor** que observa todo el tiempo. Su trabajo es simple:
- Mira si el **barrista (Call Stack)** está libre.
- Si el barrista está libre, mira si hay algo esperando en la **cola (Callback Queue)**.
- Si hay algo, le dice al barrista: "¡Oye, ya está el café que pediste antes!". Y el barrista lo entrega (ejecuta el código).

### ¿Qué significa la imagen con el ejemplo de `setTimeout`?
El código de la imagen hace algo así:
1.  **`setTimeout(..., 3000)`**: El barrista le dice al ayudante: "Espera 3 segundos y avísame". El ayudante empieza a contar.
2.  El barrista **sigue trabajando** inmediatamente (no espera 3 segundos).
3.  Pasan los 3 segundos. El ayudante suena la campana y pone el mensaje en la **Cola**.
4.  El **Event Loop** ve que el barrista terminó sus tareas actuales.
5.  El Event Loop mueve el mensaje de la **Cola** al **Call Stack** para que el barrista lo ejecute (hacer el `console.log`).

**En resumen simple:**
Node.js es muy rápido porque no se queda "congelado" esperando a que terminen cosas lentas (como esperar 3 segundos). Las delega a otros, sigue trabajando, y cuando esas cosas terminan, las mete a una cola para ejecutarlas apenas tenga un hueco libre. Eso es lo que lo hace tan eficiente para servidores web.


![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)
![alt text](image-5.png)
![alt text](image-6.png)
![alt text](image-7.png)
