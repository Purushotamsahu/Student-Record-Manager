
// storage.js — using Linked List internally

const STORAGE_KEY = "students";

// Linked List Node
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// Linked List
class LinkedList {
  constructor() {
    this.head = null;
  }

  insert(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
    } else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = newNode;
    }
  }

  delete(roll) {
    if (!this.head) return;

    if (this.head.data.roll === roll) {
      this.head = this.head.next;
      return;
    }

    let curr = this.head;
    while (curr.next && curr.next.data.roll !== roll) {
      curr = curr.next;
    }

    if (curr.next) {
      curr.next = curr.next.next;
    }
  }

  toArray() {
    let result = [];
    let curr = this.head;
    while (curr) {
      result.push(curr.data);
      curr = curr.next;
    }
    return result;
  }

  fromArray(arr) {
    this.head = null;
    arr.forEach(data => this.insert(data));
  }
}

const studentList = new LinkedList();

// Load data from localStorage
function loadFromLocalStorage() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  studentList.fromArray(saved);
}
loadFromLocalStorage();

export function getStudents() {
  return studentList.toArray();
}

export function saveStudent(student) {
  studentList.insert(student);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studentList.toArray()));
}

export function deleteStudent(roll) {
  studentList.delete(roll);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studentList.toArray()));
}
