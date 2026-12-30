const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

let students = [
  { id: '1', name: 'Deepak Dhull', branch: 'CSE', semester: 3, cgpa: 8.4, attributes: false },
  { id: '2', name: 'Riya Sharma', branch: 'CSE-DS', semester: 3, cgpa: 9.1, attributes: false },
  { id: '3', name: 'Aman Verma', branch: 'IT', semester: 3, cgpa: 7.6, attributes: true },
];

let nextId = 4;

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
    cgpa: Float
    attributes: Boolean
  }

  type Query {
    hello: String
    students: [Student!]!
    student(id: ID!): Student
    studentsByBranch(branch: String!): [Student!]!
    studentsBySemester(semester: Int!): [Student!]!
    studentsByCGPA(minCGPA: Float!): [Student!]!
    studentsByAttributes(attributes: Boolean!): [Student!]!
  }

  type Mutation {
    addStudent(name: String!, branch: String!, semester: Int!, cgpa: Float, attributes: Boolean): Student!
    updateStudent(id: ID!, name: String, branch: String, semester: Int, cgpa: Float, attributes: Boolean): Student
    deleteStudent(id: ID!): Boolean!
  }
`);

const root = {
  hello: () => 'Hello from GraphQL!',

  students: () => students,

  student: ({ id }) => students.find((s) => s.id === id) || null,

  studentsByBranch: ({ branch }) =>
    students.filter((s) => s.branch.toLowerCase() === branch.toLowerCase()),

  studentsBySemester: ({ semester }) =>
    students.filter((s) => s.semester === semester),

  studentsByCGPA: ({ minCGPA }) =>
    students.filter((s) => s.cgpa >= minCGPA),

  studentsByAttributes: ({ attributes }) =>
    students.filter((s) => s.attributes === attributes),

  addStudent: ({ name, branch, semester, cgpa, attributes }) => {
    const student = { id: String(nextId++), name, branch, semester, cgpa, attributes };
    students.push(student);
    return student;
  },

  updateStudent: ({ id, ...changes }) => {
    const student = students.find((s) => s.id === id);
    if (!student) return null;

    Object.keys(changes).forEach((key) => {
      if (changes[key] !== undefined) student[key] = changes[key];
    });

    return student;
  },

  deleteStudent: ({ id }) => {
    const before = students.length;
    students = students.filter((s) => s.id !== id);
    return students.length < before;
  },
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
