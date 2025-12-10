# Lionparcel Content Management System

#### This project follows [Clean Architecture](https://antonioleiva.com/clean-architecture-android/) pattern with adjustment for Vue

![image](https://antonioleiva.com/wp-content/uploads/2018/09/clean-architecture-own-layers.png)

---

#### FOLDER STRUCTURE IN THIS PROJECT

Contains information how this project conventions, pattern, and flows.

Generally this project is divided to 3 layers: `Domain`, `Data`, `App`
As clean architecture principles, there should have `UseCase` in the layers. <ins>But, we are adjusting the design to be more fit with our requirements, needs, and typescript advantages.</ins>

```
+ src
  + app
    + infrastructures
      + dependecies (Dependency Injection)
      + repositories (Contains data interaction like API, Socket, PubSub, etc.)
        + api (Contains business logic to interact with API service)
      + misc (Contains miscellanous function needed in the app layer)
      + services (Defining core/initial service and configuration that will be used)
    + ui
      + assets (Contains assets like images)
      + components (Contains low-level reusable component)
      + layouts (Contains the root generic container of UI that always shows in the page, example: Header, Sidebar)
      + router (Defining available route and permission logic)
      + presenters (Defining bridge interaction between data layer and app layer)
      + controllers (Contains business logic for the views)
      + views (Contains UI of the page)
      + tests (Contains Unit Testing)
  + data
    + infrastructures
      + misc (Contains miscellanous function needed in the data layer)
    + payload
      + api (API Payload, usually for POST/UPDATE request)
      + contracts (Payloads class Interfaces)
    + persistences
      + mappers (Converting received data from external to be our Domain class data type)
      + repositories
        + contracts (Data interaction Interfaces, to defining what can the repository does)
  + domain
    + entities (Defining domain of the app)
  - main.scss
  - main.ts
```

> For example if you have new task to add new UI/Features, you will through 3 steps before UI: Define the Domain -> Define the Repositories Contracts -> Define the Mapper -> Define the Payload if there are POST/UPDATE payload -> Go To App layer, define the Repositores of the app -> Create presenter -> Register them(Data Repositories, Mapper, Presenter) all to Dependency Injection

---

#### Language: Typescript

#### Framework: Vue

#### [TSyringe](https://github.com/microsoft/tsyringe) as project's main dependency injection

#### [TailwindCSS](https://tailwindcss.com/) as project's CSS framework

## Feature Flags

This project uses dual feature flagging systems (Rollout → Unleash migration):
- **[Rollout to Unleash Migration Guide](src/feature-flags/unleash/README.md)** - Complete guide for migrating from Rollout to Unleash

## Project setup

1. Copy .env.example to .env

2. `npm install`

3. `npm run serve` for development

### Compiles and minifies for production

```
npm run build
```

### Run your unit tests

```
npm test
```

### Lints and fixes files

```
npm run lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

### Naming Convertion

```
assets
      - icon.png
      - image-lion.png
      - logo.png
      - logo-2.png
```

```
Naming Routes
      - /login
      - /account/profile
      - /account/profile/2
      - /account/reset-password
```

See [Vue style guide](https://vuejs.org/v2/style-guide/)

### Build and Run Docker

```
docker build -t medusa --build-arg ENV="$env"

docker run -d -p 8080:8080 -it medusa
```

Unit Test ref:
See [Jest](https://jestjs.io/)

PRN File
See [Lebelary](http://labelary.com/viewer.html)
for viewer prn code to prn print