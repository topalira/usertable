import './UserTable.css';

const users = [
  { id: 1, name: "Оля", age: 20, city: "Киев" },
  { id: 2, name: "Игорь", age: 30, city: "Одесса" },
  { id: 3, name: "Лена", age: 25, city: "Львов" }
]

function formatAge(age) {
  return age + "лет"
}

function UserRow(props) {
  return <tr className={props.item.age < 25 ? "young" : ""}>
    <td>{props.item.name}</td>
    <td>{formatAge(props.item.age)}</td>
    <td>{props.item.city}</td>
  </tr>
}

export function UserTable() {
  return <table>
      {users.map(user => <UserRow item={user} key={user.id}/>)}
  </table>
}

export default UserTable;
