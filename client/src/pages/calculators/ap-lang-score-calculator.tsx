import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function APLangScoreCalculator() {
  const [multipleChoiceCorrect, setMultipleChoiceCorrect] = useState("35");
  const [essay1Score, setEssay1Score] = useState("6");
  const [essay2Score, setEssay2Score] = useState("6");
  const [essay3Score, setEssay3Score] = useState("6");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const mcCorrect = parseInt(multipleChoiceCorrect);
    const essay1 = parseInt(essay1Score);
    const essay2 = parseInt(essay2Score);
    const essay3 = parseInt(essay3Score);

    const mcPoints = mcCorrect * 1.227;
    const essayPoints = (essay1 + essay2 + essay3) * 3.056;
    const compositeScore = mcPoints + essayPoints;

    let apScore;
    if (compositeScore >= 104) apScore = 5;
    else if (compositeScore >= 92) apScore = 4;
    else if (compositeScore >= 74) apScore = 3;
    else if (compositeScore >= 49) apScore = 2;
    else apScore = 1;

    let description;
    if (apScore === 5) description = "Extremely Well Qualified";
    else if (apScore === 4) description = "Well Qualified";
    else if (apScore === 3) description = "Qualified";
    else if (apScore === 2) description = "Possibly Qualified";
    else description = "No Recommendation";

    setResult({
      mcPoints: mcPoints.toFixed(1),
      essayPoints: essayPoints.toFixed(1),
      compositeScore: compositeScore.toFixed(1),
      apScore,
      description,
    });
  };

  return (
    <CalculatorLayout
      title="AP Lang Score Calculator"
      description="Calculate your AP English Language and Composition exam score based on multiple choice and essay performance."
      icon={BookOpen}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Exam Scores</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="multipleChoiceCorrect">Multiple Choice Correct</Label>
              <Input
                id="multipleChoiceCorrect"
                type="number"
                min="0"
                max="45"
                value={multipleChoiceCorrect}
                onChange={(e) => setMultipleChoiceCorrect(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Out of 45 questions</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="essay1Score">Essay 1 Score (Synthesis)</Label>
              <Input
                id="essay1Score"
                type="number"
                min="0"
                max="9"
                value={essay1Score}
                onChange={(e) => setEssay1Score(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">0-9 scale</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="essay2Score">Essay 2 Score (Rhetorical Analysis)</Label>
              <Input
                id="essay2Score"
                type="number"
                min="0"
                max="9"
                value={essay2Score}
                onChange={(e) => setEssay2Score(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">0-9 scale</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="essay3Score">Essay 3 Score (Argument)</Label>
              <Input
                id="essay3Score"
                type="number"
                min="0"
                max="9"
                value={essay3Score}
                onChange={(e) => setEssay3Score(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">0-9 scale</p>
            </div>

            <Button onClick={calculate} className="w-full">
              Calculate AP Score
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Your AP Score</p>
                <p className="text-6xl font-bold text-primary">{result.apScore}</p>
                <p className="text-sm font-semibold mt-2">{result.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Multiple Choice Points</span>
                  <span className="font-bold">{result.mcPoints}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Essay Points</span>
                  <span className="font-bold">{result.essayPoints}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Composite Score</span>
                  <span className="font-bold">{result.compositeScore} / 150</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">Score Ranges:</h4>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• 5: 104-150 points</li>
                  <li>• 4: 92-103 points</li>
                  <li>• 3: 74-91 points</li>
                  <li>• 2: 49-73 points</li>
                  <li>• 1: 0-48 points</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
