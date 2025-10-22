let Todo = [];
while (true) {
  let input = prompt(
    "Enter the task \n [1] Add Task \n [2] Display tasks \n [3] Edit task \n [4] Delete \n [5] Exist"
  );
  //Add task
  if (input == 1) {
    let task = prompt("Enter the task");
    Todo.push(task);
  }
  //display task
  else if (input == 2) {
    str = ``;
    for (const [index, tsk] of Todo.entries()) {
      str += `${index + 1} ${tsk} \n`;
    }
    alert(str);
  }
  //edit
  else if (input == 3) {
    str = ``;
    for (const [index, tsk] of Todo.entries()) {
      str += `[${index + 1}] ${tsk} \n`;
    }

    let edit = prompt(
      `${str} \n enter the id and name of the new task like'id,name(3,drink)'...!`
    ).split(",");
    Todo[edit[0] - 1] = edit[1];
  }
  //delete
  else if (input == 4) {
    str = ``;
    for (const [index, tsk] of Todo.entries()) {
      str += `[${index + 1}] ${tsk} \n`;
    }

    let Delete = prompt(`${str} \n Enter the id of task to delete`);
    Todo.splice(Delete - 1, 1);
  }

  //Exist
  else if (input == 5) {
    break;
  } else "Invalid input...";
}
