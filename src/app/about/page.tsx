import Link from "next/link";
function page() {
  return (
    <>
      <h1>About</h1>
      <Link href="/home">Home</Link>
      <br />
      <Link href="/contact">Contact</Link>
    </>
  );
}

export default page;
