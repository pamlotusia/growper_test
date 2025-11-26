import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ChallengeCard() {
  return (
    <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950/20">
      <CardHeader>
        <CardTitle className="text-orange-700 dark:text-orange-400">Challenge</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-orange-600 dark:text-orange-300">Implement your ideas</p>
      </CardContent>
    </Card>
  );
}
