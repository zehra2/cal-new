import { useState } from "react";
import { CalculatorLayout } from "@/components/calculator-layout";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Course {
  id: number;
  name: string;
  grade: string;
  credits: string;
}

export default function GPACalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "", grade: "A", credits: "3" },
  ]);
  const [result, setResult] = useState<any>(null);

  const gradePoints: Record<string, number> = {
    "A+": 4.0,
    "A": 4.0,
    "A-": 3.7,
    "B+": 3.3,
    "B": 3.0,
    "B-": 2.7,
    "C+": 2.3,
    "C": 2.0,
    "C-": 1.7,
    "D+": 1.3,
    "D": 1.0,
    "F": 0.0,
  };

  const addCourse = () => {
    const newId = Math.max(...courses.map((c) => c.id)) + 1;
    setCourses([...courses, { id: newId, name: "", grade: "A", credits: "3" }]);
  };

  const removeCourse = (id: number) => {
    if (courses.length > 1) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  const updateCourse = (id: number, field: keyof Course, value: string) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const calculate = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach((course) => {
      const credits = parseFloat(course.credits) || 0;
      const points = gradePoints[course.grade] || 0;
      totalPoints += points * credits;
      totalCredits += credits;
    });

    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    setResult({
      gpa: gpa.toFixed(2),
      totalCredits: totalCredits.toFixed(1),
      totalCourses: courses.length,
    });
  };

  return (
    <CalculatorLayout
      title="GPA Calculator"
      description="Calculate your Grade Point Average based on your course grades and credits."
      icon={GraduationCap}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle>Courses</CardTitle>
            <Button onClick={addCourse} size="sm" variant="outline" data-testid="button-add-course">
              <Plus className="h-4 w-4 mr-1" />
              Add Course
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {courses.map((course, index) => (
              <div key={course.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-semibold">Course {index + 1}</Label>
                  {courses.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCourse(course.id)}
                      data-testid={`button-remove-${course.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="space-y-2">
                  <Input
                    placeholder="Course name (optional)"
                    value={course.name}
                    onChange={(e) => updateCourse(course.id, "name", e.target.value)}
                    data-testid={`input-name-${course.id}`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Grade</Label>
                    <Select
                      value={course.grade}
                      onValueChange={(value) => updateCourse(course.id, "grade", value)}
                    >
                      <SelectTrigger data-testid={`select-grade-${course.id}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(gradePoints).map((grade) => (
                          <SelectItem key={grade} value={grade}>
                            {grade} ({gradePoints[grade]})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Credits</Label>
                    <Input
                      type="number"
                      step="0.5"
                      value={course.credits}
                      onChange={(e) => updateCourse(course.id, "credits", e.target.value)}
                      data-testid={`input-credits-${course.id}`}
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button onClick={calculate} className="w-full" data-testid="button-calculate">
              Calculate GPA
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Your GPA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-2">Grade Point Average</p>
                <p className="text-5xl font-bold font-mono text-primary" data-testid="text-gpa">
                  {result.gpa}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Total Courses</span>
                  <span className="font-semibold font-mono">{result.totalCourses}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Total Credits</span>
                  <span className="font-semibold font-mono">{result.totalCredits}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted text-xs space-y-1">
                <p className="font-semibold">GPA Scale:</p>
                <p className="text-muted-foreground">
                  4.0 = A (Excellent) | 3.0 = B (Good) | 2.0 = C (Average) | 1.0 = D (Below Average)
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CalculatorLayout>
  );
}
