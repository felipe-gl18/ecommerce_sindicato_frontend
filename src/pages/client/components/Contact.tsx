import { ContactIcon, MailIcon } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { useStore } from "../../../contexts/StoreContext";

export default function Contact() {
  const { store } = useStore();
  return (
    <div className="w-full px-12 py-8">
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-start">Contact Us</CardTitle>
          <CardDescription className="text-start">
            Please, if you have any doubts or need support, contact Us through
            our email
          </CardDescription>
          <CardAction>
            <ContactIcon size={22} />
          </CardAction>
        </CardHeader>
        <CardContent className="flex p-4 mx-4 rounded-md  bg-muted/90 justify-start items-center gap-2 text-start font-medium">
          <div className="flex justify-center items-center w-8 h-8 rounded-full bg-white">
            <MailIcon size={16} />
          </div>
          <a
            href={`mailto:${store?.email}`}
            className="font-medium hover:underline"
          >
            {store?.email}
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
