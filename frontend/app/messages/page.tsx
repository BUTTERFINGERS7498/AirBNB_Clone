import AccountSplit from "@/components/AccountSplit";
import Header from "@/components/Header";

export default function MessagesPage() {
  return (
    <>
      <Header compact />
      <AccountSplit
        title="Messages"
        heading="You don't have any messages"
        body="When you book a trip or experience, messages from your host will show up here."
        action={{ href: "/", label: "Explore homes" }}
        art="message"
      />
    </>
  );
}
