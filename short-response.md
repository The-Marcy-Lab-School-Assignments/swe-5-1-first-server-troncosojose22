# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

We say that a server is **listening** when it is actively waiting for incoming network requests on a specific address and port. The **host** is the machine or computer where the server is running, a **port** is a numbered endpoint on a host, ports allow hosts to run and receive requests for different services at the same time, and **localhost** refers to the same computer that is holding the server.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

`req` is the request object containing information about what the client sent (for example, `req.method `tells you whether it’s a **GET** or **POST** request, and `req.url` shows the requested path), while `res` is the response object used to send data back to the client (for example, `res.writeHead()` sets the HTTP status code and headers, and `res.end()` sends the response body and finishes the request).

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

**Routing** is the process by which a **server** decides how to handle incoming **requests** based on their **URL** and **HTTP method**. We implement it using `node:http` by inspecting the `req.method`and the `req.url` and then using conditional `if/else` statements to route the request accordingly.

It is important to use `return` after calling `res.end()` because `res.end()` finishes the response but it doesn't stop further code from also running, which may cause another response to try and be sent, like a `404` status code.
