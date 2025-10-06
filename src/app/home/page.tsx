"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

function page() {
  const router = useRouter();
  const handleNavigation = (routerName) => {
    router.push(routerName);
  };
  return (
    <div>
      <h1>Home</h1>
      {/* <Link href="/about">About</Link>
      <br />
      <Link href="/contact">Contact</Link> */}

      <button onClick={() => handleNavigation("/about")}>About</button>
      <br />
      <button onClick={() => handleNavigation("/contact")}>Contact</button>
    </div>
  );
}

export default page;
