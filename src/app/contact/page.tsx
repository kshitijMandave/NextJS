import Link from "next/link";
function page() {
  return (
    <div>
      <h1>Contact</h1>
      <Link href="/home">Home</Link>
      <br />
      <Link href="/about">About</Link>
    </div>
  );
}

export default page;
