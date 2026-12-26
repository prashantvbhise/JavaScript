let person = {
  firstName: "Prashant",
  lastName: "Bhise",
  fullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },
};
person.firstName = "Ankush";
person.lastName = "V Bhise";
person.age = 35;
person.gender = "Male";
console.log(person);
console.log(person.fullName())
