# My Architectural Decisions

When I started building this project, I wanted to focus on creating a system that was both flexible and easy to maintain over the long term. I made several key decisions along the way that I believe helped achieving those goals.

## 1. Using the URL for Application State

One of the first decisions I made was to keep the primary state of the application, such as the selected task identification, the sorting order, and the active filters, directly in the URL through search parameters. I chose this approach because I believe that the URL should be the single source of truth for the user's current view. This makes it possible for a user to copy the link from their browser and send it to a colleague, who will then see exactly the same task and filters. It also helped me keep the split-screen layout in sync without having to implement a complex global state management library.

## 2. Building a Dynamic Form Engine

The core requirement of this assignment was to handle forms that are defined at runtime by an application programming interface. To solve this, I built a dynamic engine which I called the Schema Form.

- I decided to extract the complex logic into a custom hook. This keeps all of the calculations for field visibility and validation in one central place, which makes the actual user interface components much smaller and easier to read.
- I also broke the form down into smaller, modular components such as the form header and the form sections. This ensures that even if a form becomes very large with many fields, the code remains manageable and does not turn into a single, massive file that is difficult to navigate.

## 3. Organizing the Project by Feature

I organized the source code into feature-based modules. For example, everything related to tasks is located within its own directory. I personally prefer this organization over a standard structure where components are scattered across global folders. It makes it very obvious where the logic, the types, and the user interface parts for a specific feature live, which I find speeds up development when you need to make changes to a specific area of the application.

## 4. Performance and Design

I used the latest version of Tailwind CSS and some base components to create a clean and modern look. I added some subtle backdrop blur effects to certain elements to give the interface a more premium feel. Regarding performance, I used memoization for the filtering and sorting calculations. This ensures that the application remains fast and responsive even if the list of tasks grows much larger than it is now.

## Areas for improvement

There are a few things I would like to add:

- I would implement a caching layer for the schemas. Currently, the application fetches the schema every time you select a distinct task. Using a tool to cache these would make the interface feel nearly instantaneous.
- I would add a virtualized list for the task queue. If the number of tasks grew to several hundred or thousands, rendering all of those elements would slow down the browser. Virtualization would solve that perfectly.
- I would also look into using a more formal validation library to ensure that all of the data entered into the forms is perfectly accurate and type-safe before it is ever sent to the backend.

## Assumptions

- I assumed that the urgency of a task is based on how close the deadline is to the current date, and I used simple color coding to show that to the user.
- I assumed that any checkbox marked as required in the schema must be checked by the user in order for them to successfully submit the form.
- Since this project uses a mock data source, I handled all of the filtering and sorting on the client side. In a real production environment, I would expect the backend to handle those operations through the application programming interface.
