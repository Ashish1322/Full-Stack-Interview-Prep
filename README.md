# Full Stack Interview Preparation

Revision notes from [notes/revision/questions.txt](notes/revision/questions.txt), arranged so each topic is easy to scan before an interview. The answers are the ones already written there.

Behavioral answers: [BEHAVIORAL.md](BEHAVIORAL.md). Practice code is listed at the bottom.

## Contents

- [Intro](#intro)
- [Vonage](#vonage)
- [JavaScript](#javascript)
- [Node.js and Express](#nodejs-and-express)
- [Security](#security)
- [React](#react)
- [Micro frontends](#micro-frontends)
- [Microservices](#microservices)
- [One million requests](#one-million-requests)
- [System design, LLD](#system-design-lld)
- [Practice code](#practice-code)

## Intro

Hi, I'm Ashish.

1. I did my bachelors in Computer Science and Engineering from Chandigarh Engineering college.
2. I'm currently working as an SDE-2 in the Applied AI Engineering team at 24[7].ai, with around 3 years of experience in software engineering.
3. My primary work has been building an Agentic Runtime, a production-grade execution framework for orchestrating multiple LLM agents, tools, and workflows to power enterprise conversational AI applications.
4. My experience spans both backend and frontend development. On the backend, I've worked extensively with Python, FastAPI, Node.js and Express, building APIs, asynchronous services and distributed systems.


## JavaScript

### Hoisting

Hoisting means JavaScript processes variable and function declarations before executing the code.

- `var` is hoisted and initialized with `undefined`.
- `let` and `const` are hoisted but cannot be accessed before declaration (Temporal Dead Zone).

### What is the difference between `var`, `let`, and `const`?

`var` is function-scoped and can be redeclared and reassigned. `let` is block-scoped and can be reassigned but not redeclared in the same scope. `const` is block-scoped and cannot be reassigned. Generally, we prefer `const` by default and `let` when reassignment is required.

### `process.nextTick`

`process.nextTick()` schedules a callback to execute after the current synchronous operation completes, but before the Event Loop continues to its next phase.

### `setImmediate` and `setTimeout`

`setImmediate()` is useful when we want to execute a callback after the current Poll phase. `setTimeout()` schedules execution after a minimum delay, whereas `setImmediate()` schedules execution in the Check phase.

### What is a closure?

A closure is a function bundled with its lexical environment, allowing it to access variables from its outer scope even after the outer function has finished executing.

- Data privacy.
- Maintaining state.
- Event handlers.
- Callbacks.
- Remember: Closure does not keep the outer function on the call stack; it keeps access to the required lexical environment.

### Execution context

It is the isolated environment where a specific piece of code is evaluated and executed.

JavaScript execution context has two main phases:

| Phase | What happens? |
| --- | --- |
| Creation phase | Memory is allocated for variables and functions. |
| Execution phase | Code executes line by line and values are assigned. |

### What is hoisting?

Hoisting is JavaScript's behaviour where variable and function declarations are processed during the creation phase of the execution context before code execution. `var` gets initialized with `undefined`, while `let` and `const` remain in the Temporal Dead Zone until initialization.

### Promise

- A Promise is used to handle asynchronous operations in JavaScript without blocking the main execution thread.
- A Promise is an object that represents the result of an asynchronous operation. It tells us whether the operation is still running, completed successfully, or failed.
- A Promise is an object representing an asynchronous operation. It has three states: pending, fulfilled, and rejected. We handle its results using `then()`, `catch()`, or `async/await`.

### What is `async` / `await`?

Async/await is syntactic sugar over Promises that makes asynchronous code easier to read. `await` pauses the current async function until a Promise settles, but it doesn't block the JavaScript main thread.

### What is the Event Loop?

The Event Loop manages asynchronous operations in JavaScript. It checks whether the Call Stack is empty and then moves pending callbacks from the queues to the Call Stack for execution.

| Component | Meaning |
| --- | --- |
| Call Stack | Executes synchronous JavaScript code. |
| Web APIs | Handle operations like timers, network requests and DOM events. |
| Microtask Queue | Stores Promise callbacks and `queueMicrotask()` callbacks. |
| Macrotask Queue | Stores callbacks like `setTimeout`, `setInterval` and I/O events. |
| Event Loop | Moves callbacks to the Call Stack when it's available. |

### Spread vs rest

The spread operator expands elements of arrays or objects, whereas the rest operator collects multiple elements into a single array or object. Both use the `...` syntax, depending on where they are used.

### Destructuring

Destructuring is an ES6 feature that allows us to extract values from arrays and properties from objects into separate variables using concise syn

### `this`

1. In JavaScript, `this` refers to the execution context of a function. In regular functions, its value is determined by how the function is called, not where it is defined.
2. Regular functions have their own `this`, determined by how they are called. Arrow functions don't have their own `this`; they inherit it from their surrounding lexical scope.

### Prototypes

Prototypes are JavaScript's mechanism for inheritance. Every object can inherit properties and methods from another object through the prototype chain. ES6 classes provide cleaner syntax using `extends` and `super`, but internally use prototypes.

Practice: [js/prototypes.js](js/prototypes.js)

### Debouncing

Debouncing delays function execution until a specified period of inactivity. It is commonly used in search inputs to reduce unnecessary API calls.

```javascript
function debounce(func, delay) {
    let timer;
    return function (...args) {
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}
```

Practice: [js/debounce.js](js/debounce.js)

### Throttling

Throttling limits how frequently a function executes. For example, if the delay is 1 second, the function executes at most once per second, regardless of how frequently the event occurs.

- Debounce = Execute after the user stops.
- Throttle = Execute at controlled intervals.

```javascript
function throttle(func, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        }
    };
}
```

Practice: [js/throtelling.js](js/throtelling.js)

## Node.js and Express

### What is Node.js?

Node.js is a JavaScript runtime built on Chrome's V8 engine. It allows us to run JavaScript outside the browser.

It uses a single-threaded, event-driven, non-blocking I/O architecture, which makes it efficient for handling multiple concurrent requests.

1. V8 Engine: Executes JavaScript code.
2. Event Loop: Manages asynchronous operations and callbacks.
3. Libuv: Handles async I/O operations and provides a thread pool.
4. Callback Queue: Stores callbacks waiting for execution.
5. Thread Pool: Handles tasks like file system operations, DN

### If Node.js is single-threaded, how does it handle multiple requests?

Node.js uses non-blocking I/O and the event loop. While one request waits for a database or API response, Node.js can process other requests. This allows it to handle many concurrent connections efficiently.

### Is Node.js completely single-threaded?

No. JavaScript execution is primarily single-threaded, but Node.js uses Libuv's thread pool and worker threads for certain operations and CPU-intensive tasks.

### Middleware

Middleware in Express.js is a function that executes during the request-response cycle. It can access request and response objects and the next function. We commonly use middleware for authentication, logging, validation, error handling and parsing request bodies.

### What is error handling?

Error handling is the process of catching and managing application errors so that the server doesn't crash and the client receives a proper response.

Common errors:

- Invalid user input.
- Database connection failure.
- API request failure.
- Authentication errors.
- Internal server errors.

### Centralised error middleware

IMPL Pending.

Centralized error middleware is a common place where we handle errors from all routes instead of writing error responses separately in every endpoint.

### Authentication and JWT

Authentication is the process of verifying who the user is.

JWT is a compact token format used to securely transfer information between client and server.

It is commonly used for authentication because the server can verify the token without storing a session for every user.

A JWT consists of three parts:

- Header: Token type and signing algorithm.
- Payload: User information and claims.
- Signature: Verifies token integrity and authenticity.

Important: JWT payload is encoded, not encrypted. Never store passwords or sensitive information inside it.

### Access token vs refresh token

| Access token | Refresh token |
| --- | --- |
| Short-lived | Long-lived |
| Accesses APIs | Generates new access tokens |
| Sent with API requests | Sent to refresh endpoint |
| Limited expiration | Longer expiration |

### Why do we need refresh tokens?

Access tokens have a short expiry for security. Refresh tokens allow users to generate new access tokens without logging in repeatedly.

### Where do you store JWT tokens?

On the web, I prefer storing refresh tokens in Secure, HttpOnly, SameSite cookies. Access tokens can be kept in memory. I avoid storing sensitive tokens in localStorage because of XSS risks.

### How do you implement RBAC in a real application?

I store user roles in the database, include the relevant role or permissions in the authenticated user context, and create reusable authorization middleware to restrict specific routes.

- 403: Permission problem
- 401: Authentication problem

### Streams

Streams are used to process data chunk by chunk instead of loading the entire data into memory at once.

They are useful when working with large files, videos, network requests, and file uploads.

Example: Instead of loading a 1GB file completely into memory, Node.js reads and processes smaller chunks.

Node.js has four main types:

| Stream | Purpose | Example |
| --- | --- | --- |
| Readable | Reads data | Reading a file |
| Writable | Writes data | Writing a file |
| Duplex | Reads and writes | TCP socket |
| Transform | Reads, modifies and writes | Compression |

Practice: [nodejs/streams.js](nodejs/streams.js)

### Why use streams instead of `readFile()`?

`readFile()` loads the entire file into memory, whereas streams process data chunk by chunk, making them more memory-efficient for large files.

### What is `pipe()`?

`pipe()` connects a readable stream to a writable stream and automatically transfers data between them.

### What is backpressure?

Backpressure occurs when data is produced faster than the destination can consume it. Node.js manages this by slowing down the readable stream when the writable stream is overloaded.

### What is the difference between Duplex and Transform?

Duplex streams support both reading and writing independently, whereas Transform streams modify data while passing it from readable to writable.

### What is event-driven programming?

Event-driven programming is a programming approach where the execution of certain functions depends on events or actions.

Instead of directly calling another function, one component emits an event and another component listens for it.

Real-world example. Suppose a user completes a payment:

1. Payment service emits `paymentSuccess`.
2. Email service listens for `paymentSuccess`.
3. Notification service listens for `paymentSuccess`.

### Worker threads

Worker Threads allow us to execute JavaScript code in separate threads instead of blocking the main thread.

Node.js normally executes JavaScript on a single main thread. For CPU-intensive tasks, we can use Worker Threads to perform computations in parallel.

Examples:

- Image processing
- Large data calculations
- File encryption
- Complex mathematical operations

Practice: [nodejs/worker_threads/main.js](nodejs/worker_threads/main.js)

### Does every worker have its own event loop?

Yes. Each worker thread has its own JavaScript execution environment and event loop.

### Should we use Worker Threads for database queries?

Generally no. Database queries are I/O-intensive, so asynchronous operations are more suitable. Worker Threads are mainly useful for CPU-bound work.

### What is clustering?

Clustering in Node.js allows us to create multiple worker processes that share the same server port.

Each process runs independently and has its own JavaScript execution environment and event loop.

It helps utilize multiple CPU cores and handle more incoming requests.

Example: If your server has 4 CPU cores, you can create multiple Node.js worker processes to handle requests in parallel.

### Why do we need clustering?

Because a single Node.js process primarily uses one CPU core for JavaScript execution. Clustering allows us to utilize multiple CPU cores by running multiple processes.

### CORS

CORS stands for Cross-Origin Resource Sharing. It is a browser security mechanism that controls whether a frontend application can access resources from a different origin. In Express.js, we configure CORS using middleware and specify allowed origins, methods and headers.

### What is a preflight request?

It is an automatic OPTIONS request sent by the browser before certain cross-origin requests to check whether the server allows the actual request.

### What is the difference between rate limiting and throttling?

Rate limiting defines the maximum number of requests allowed within a time window, whereas throttling controls the rate at which requests are processed.

| Algorithm | Explanation |
| --- | --- |
| Fixed Window | Limits requests within a fixed time window |
| Sliding Window | Tracks requests over a moving time window |
| Token Bucket | Allows requests using available tokens |
| Leaky Bucket | Processes requests at a controlled rate |

## Security

| Threat | Where | What it is | Prevention |
| --- | --- | --- | --- |
| XSS | Browser | Malicious JavaScript injection. | Escaping, sanitization, CSP. |
| SQL injection | Database | Malicious SQL injection. | Parameterized queries. |
| Validation | Input | Check incoming data before processing. | Joi, Zod, Pydantic. |

Weak:

```sql
const query = `SELECT * FROM users
               WHERE email = '${email}'`;
```

Good:

```javascript
const query = "SELECT * FROM users WHERE email = $1";
const result = await pool.query(query, [email]);
```

Other security practices:

- Helmet: Secure HTTP headers.
- bcrypt / Argon2: Password hashing.
- JWT: Authentication.
- Rate limiting: Prevent API abuse.
- HTTPS: Encrypt communication.

## React

### Components

Components are reusable, independent building blocks of a React application. They help divide the UI into smaller pieces.

### Hooks

1. `useState` allows us to create and manage state inside functional components.
2. `useEffect` is used to synchronize a component with external systems, such as API calls, subscriptions, timers, and event listeners.
3. `useRef` is used to persist mutable values across renders without triggering re-renders. It is commonly used to access DOM elements or store timer IDs and other mutable values.

### `useMemo`

`useMemo` is a React Hook used for memoization of values. It caches the result of a calculation and recomputes it only when its dependencies change. It helps avoid expensive recalculations during component re-renders.

### `useCallback`

`useCallback` is a React Hook used to memoize function references. It returns the same function between renders until its dependencies change. It is particularly useful when passing callbacks to memoized child components to avoid unnecessary re-renders.

Practice: [reactfrontent/src/App.jsx](reactfrontent/src/App.jsx)

### Virtual DOM

Virtual DOM is a lightweight JavaScript representation of the actual DOM. React uses it to calculate UI changes and efficiently update the browser DOM when state or props change.

### Reconciliation

Reconciliation is the process React uses to compare the previous rendered tree with the new rendered tree and determine what changes are required.

React uses its reconciliation algorithm, commonly associated with the Fiber architecture, to determine how updates should be processed.

### What is React Fiber?

Fiber is React's reconciliation architecture that allows rendering work to be prioritized, paused, resumed, and coordinated.

### Controlled component

A controlled component is a form element whose value is controlled by React state. React state becomes the single source of truth for the input value.

### Context API

Context API is a built-in React feature used for global state sharing. It helps avoid prop drilling by allowing components to access shared data directly using `useContext`. We create a context, provide values through a Provider, and consume those values in child components. It is commonly used for authentication, themes, and user preferences.

Practice: [reactfrontent/src/context/CounterProvider.jsx](reactfrontent/src/context/CounterProvider.jsx)

### Redux

Redux Toolkit (RTK) is the recommended way to manage global state in React applications. It simplifies Redux by reducing boilerplate code.

| Concept | Meaning |
| --- | --- |
| Store | Central place where the application's global state is maintained |
| Action | An object describing what happened |
| Reducer | Function that decides how state changes based on an action |
| Dispatch | Sends an action to the Redux store |
| Selector | Reads data from the Redux store |

Thunk is middleware that allows action creators to perform asynchronous operations, such as API calls, before dispatching actions.

### Lazy loading

Code splitting divides a large JavaScript bundle into smaller chunks, reducing the initial bundle size. Lazy loading loads those chunks only when required. In React, we use `React.lazy()` with `Suspense` to dynamically load components and display fallback UI while they load. I would commonly use this for dashboard pages, admin modules, and routes that users don't access immediately.

### Error boundaries

Error Boundaries are React components that catch JavaScript errors in their child component tree during rendering and display a fallback UI instead of crashing the entire application.

Imagine your application has:

- Navbar
- Sidebar
- Dashboar
- User Profile

If the Dashboard throws a rendering error, an Error Boundary can prevent the entire application from going blank.

### Redux vs Context API

- Context = Sharing mechanism. It helps components access the same data without prop drilling.
- Redux = State management system. It provides a structured way to update, track, and manage shared state.

Context API is not a replacement for Redux in every situation.

Context doesn't inherently provide:

- Centralized update logic.
- Built-in debugging and time-travel tools.
- Middeware.
- Selective subscriptions to individual state slices.

Redux Toolkit provides these capabilities.

## Micro frontends

1. Micro Frontends is an architecture where a large frontend application is divided into smaller independent applications owned by different teams.
2. For integration, we can use Webpack Module Federation, where one application acts as a host and other applications expose components as remote modules.
3. For state sharing, we can use props, a shared Redux store, custom browser events, or backend APIs depending on the use case. I prefer keeping local UI state within each micro frontend and sharing only common business state.
4. For deployment, each micro frontend has its own repository and CI/CD pipeline. We can build and deploy them independently to services like AWS S3 and CloudFront. The host dynamically loads remote modules at runtime, so one team's deployment doesn't necessarily require redeploying the entire application.

## Microservices

We use microservices when an application grows and different business domains need independent development, deployment and scaling. It allows teams to work independently and isolates failures. However, it introduces complexity around networking, monitoring, distributed transactions and data consistency.

### Communication

1. Synchronous
   1. HTTP or REST
      1. Increase latency
      2. One service has dependency on other
2. Asynchronous
   - Loose coupling.
   - Better scalability.
   - Better resilience.
   - Background processing.

I prefer synchronous communication when an immediate response is required, such as fetching user details or validating a request. For background operations like sending emails, processing payments asynchronously, or updating analytics, I prefer message queues because they decouple services.

### Saga

Since traditional ACID transactions don't work across independent service databases, we use the Saga pattern. Each service performs a local transaction, and if something fails, compensating transactions are executed to maintain business consistency.

## One million requests

Answer in this order:

1. Load balancer distributes traffic.
2. API Gateway handles routing and rate limiting.
3. Stateless microservices scale horizontally.
4. Redis caches frequently accessed data.
5. SQS/Kafka handles asynchronous workloads.
6. Database read replicas handle read-heavy workloads.
7. CDN serves static content.
8. Monitoring and autoscaling help handle traffic spikes.

## System design, LLD

### Composition

Composition over inheritance is a design principle where we prefer combining independent objects to achieve functionality instead of creating deep inheritance hierarchies. Inheritance represents an IS-A relationship, whereas composition represents a HAS-A relationship. Composition provides better flexibility, reusability, and loose coupling because we can change or replace dependencies without modifying the main class.

### Interface

An Interface is a contract that defines what methods or properties a class or object should provide, without necessarily specifying how they are implemented.

### Abstract class

An Abstract Class is a class that cannot be instantiated directly. It is designed to be inherited by other classes and can contain both abstract methods (without implementation) and concrete methods (with implementation).

In simple words: An abstract class provides a common blueprint with some predefined functionality that child classes can reuse or override.

### Aggregation vs composition

Both represent a HAS-A relationship, but they differ in object ownership and lifecycle dependency.

- Aggregation: Weak relationship. The child object can exist independently of the parent.
- Composition: Strong relationship. The child object's lifecycle is dependent on the parent.

### Index

A database index is a data structure that improves the speed of data retrieval operations. Instead of scanning every row in a table, the database uses an index to locate the required records efficiently.

Think of it like the index at the back of a book. Instead of reading every page to find a topic, you look it up in the index.

## Practice code

Re-do these from memory, then compare with the file.

| File | Topic |
| --- | --- |
| [js/debounce.js](js/debounce.js) | Debounce |
| [js/throtelling.js](js/throtelling.js) | Throttle |
| [js/prototypes.js](js/prototypes.js) | Prototypes |
| [js/promise_all.js](js/promise_all.js) | `Promise.all` |
| [js/group_objects_property.js](js/group_objects_property.js) | Group objects by a property |
| [js/linkedList.js](js/linkedList.js) | Linked list |
| [js/queue.js](js/queue.js) | Queue |
| [js/lru.js](js/lru.js) | LRU cache |
| [js/lru2.js](js/lru2.js) | LRU cache, second version |
| [js/tree.js](js/tree.js) | Tree |
| [nodejs/streams.js](nodejs/streams.js) | Streams |
| [nodejs/worker_threads/main.js](nodejs/worker_threads/main.js) | Worker threads |
| [nodejs/server/server.js](nodejs/server/server.js) | Express server, user routes, auth middleware |
| [reactfrontent/src/App.jsx](reactfrontent/src/App.jsx) | Counter, `useMemo`, `useCallback` |
| [reactfrontent/src/context/CounterProvider.jsx](reactfrontent/src/context/CounterProvider.jsx) | Context |

Run the server from `nodejs/server` after `npm install`. Run the React app from `reactfrontent` with `npm install` and `npm run dev`.
