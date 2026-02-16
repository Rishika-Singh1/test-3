function UserList({ users }) {
  return (
    <div>
      {users.map((u) => (
        <div key={u.id}>
          {u.name} - ₹{u.price}
        </div>
      ))}
    </div>
  );
}

export default UserList;
