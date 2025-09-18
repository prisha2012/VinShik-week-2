export default function Home() {
  // This page immediately redirects to /forgot-password
  return null;
}

export async function getServerSideProps() {
  return {
    redirect: {
      destination: "/forgot-password",
      permanent: false,
    },
  };
}
