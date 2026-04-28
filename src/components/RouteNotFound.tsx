import { BadgeQuestionMarkIcon } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export default function RouteNotFound() {
  const navigate = useNavigate();
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BadgeQuestionMarkIcon />
        </EmptyMedia>
        <EmptyTitle>Route not found, sorry!</EmptyTitle>
        <EmptyDescription>
          We haven't found any routes. Get started by signing in.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => navigate("/auth/login")}>Login</Button>
      </EmptyContent>
    </Empty>
  );
}
