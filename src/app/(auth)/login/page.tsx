export default function loginPage() {
  return (
    <form action="submit">
      <label>username</label>
      <input
        type="text"
        aria-label="username"
        placeholder="Enter Username or ID"
      />
      <label>password</label>
      <input
        type="password"
        aria-label="username"
        placeholder="Enter Password"
      />
    </form>
  );
}
