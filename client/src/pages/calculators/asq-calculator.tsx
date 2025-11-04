import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { Baby } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ASQCalculator() {
  const [ageMonths, setAgeMonths] = useState("24");
  const [communicationScore, setCommunicationScore] = useState("45");
  const [grossMotorScore, setGrossMotorScore] = useState("50");
  const [fineMotorScore, setFineMotorScore] = useState("40");
  const [problemSolvingScore, setProblemSolvingScore] = useState("48");
  const [personalSocialScore, setPersonalSocialScore] = useState("52");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const scores = {
      communication: parseInt(communicationScore),
      grossMotor: parseInt(grossMotorScore),
      fineMotor: parseInt(fineMotorScore),
      problemSolving: parseInt(problemSolvingScore),
      personalSocial: parseInt(personalSocialScore),
    };

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const averageScore = totalScore / 5;

    const cutoffs = {
      communication: 38,
      grossMotor: 42,
      fineMotor: 35,
      problemSolving: 40,
      personalSocial: 43,
    };

    const concerns = [];
    if (scores.communication < cutoffs.communication) concerns.push("Communication");
    if (scores.grossMotor < cutoffs.grossMotor) concerns.push("Gross Motor");
    if (scores.fineMotor < cutoffs.fineMotor) concerns.push("Fine Motor");
    if (scores.problemSolving < cutoffs.problemSolving) concerns.push("Problem Solving");
    if (scores.personalSocial < cutoffs.personalSocial) concerns.push("Personal-Social");

    let recommendation;
    if (concerns.length === 0) {
      recommendation = "Development appears on track. Continue monitoring.";
    } else if (concerns.length <= 2) {
      recommendation = "Some areas may need attention. Discuss with pediatrician.";
    } else {
      recommendation = "Multiple areas of concern. Schedule developmental screening.";
    }

    setResult({
      totalScore: totalScore.toFixed(0),
      averageScore: averageScore.toFixed(1),
      concerns,
      recommendation,
      concernCount: concerns.length,
    });
  };

  return (
    <CalculatorLayout
      title="ASQ Calculator"
      description="Ages and Stages Questionnaire calculator for developmental screening and child assessment."
      icon={Baby}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Child Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ageMonths">Child's Age (months)</Label>
              <Select value={ageMonths} onValueChange={setAgeMonths}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="12">12 months</SelectItem>
                  <SelectItem value="18">18 months</SelectItem>
                  <SelectItem value="24">24 months</SelectItem>
                  <SelectItem value="30">30 months</SelectItem>
                  <SelectItem value="36">36 months</SelectItem>
                  <SelectItem value="48">48 months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="communicationScore">Communication Score</Label>
              <Input
                id="communicationScore"
                type="number"
                min="0"
                max="60"
                value={communicationScore}
                onChange={(e) => setCommunicationScore(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">0-60 points</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grossMotorScore">Gross Motor Score</Label>
              <Input
                id="grossMotorScore"
                type="number"
                min="0"
                max="60"
                value={grossMotorScore}
                onChange={(e) => setGrossMotorScore(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fineMotorScore">Fine Motor Score</Label>
              <Input
                id="fineMotorScore"
                type="number"
                min="0"
                max="60"
                value={fineMotorScore}
                onChange={(e) => setFineMotorScore(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="problemSolvingScore">Problem Solving Score</Label>
              <Input
                id="problemSolvingScore"
                type="number"
                min="0"
                max="60"
                value={problemSolvingScore}
                onChange={(e) => setProblemSolvingScore(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="personalSocialScore">Personal-Social Score</Label>
              <Input
                id="personalSocialScore"
                type="number"
                min="0"
                max="60"
                value={personalSocialScore}
                onChange={(e) => setPersonalSocialScore(e.target.value)}
              />
            </div>

            <Button onClick={calculate} className="w-full">
              Evaluate Development
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Assessment Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={`p-4 rounded-lg border ${
                result.concernCount === 0 ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' :
                result.concernCount <= 2 ? 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800' :
                'bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800'
              }`}>
                <p className="text-sm font-semibold mb-2">Recommendation:</p>
                <p className="text-sm">{result.recommendation}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Total Score</span>
                  <span className="font-bold">{result.totalScore} / 300</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="text-sm font-medium">Average Score</span>
                  <span className="font-bold">{result.averageScore} / 60</span>
                </div>

                {result.concerns.length > 0 && (
                  <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950">
                    <p className="text-sm font-semibold mb-2">Areas of Concern:</p>
                    <ul className="text-sm space-y-1">
                      {result.concerns.map((concern: string, index: number) => (
                        <li key={index}>• {concern}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                * This calculator provides screening estimates only. Consult with a pediatrician for comprehensive developmental assessment.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
