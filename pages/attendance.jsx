'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/router';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const employees = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
  { id: 3, name: 'Mike Johnson' },
];

export default function AttendancePage() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [attendance, setAttendance] = useState({});

  const handleDateChange = (days) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setDate(newDate.getDate() + days);
      return newDate;
    });
  };
  
  const handleAttendanceChange = (employeeId, status) => {
    setAttendance(prev => ({
        ...prev,
        [employeeId]: status
    }));
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
           <div className="flex items-center justify-between mb-4">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl text-center flex-grow font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Day-wise Attendance
                </CardTitle>
                 <div className="w-10"></div>
            </div>
             <div className="flex items-center justify-center gap-4">
                <Button variant="outline" size="icon" onClick={() => handleDateChange(-1)}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <h3 className="text-xl font-semibold text-center">
                    {currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </h3>
                <Button variant="outline" size="icon" onClick={() => handleDateChange(1)}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <div className="grid gap-6">
                {employees.map(employee => (
                    <div key={employee.id} className="p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30 flex items-center justify-between">
                        <p className="font-semibold">{employee.name}</p>
                        <RadioGroup 
                            value={attendance[employee.id] || 'present'}
                            onValueChange={(status) => handleAttendanceChange(employee.id, status)}
                            className="flex items-center gap-4"
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="present" id={`present-${employee.id}`} className="text-green-500 border-green-500"/>
                                <Label htmlFor={`present-${employee.id}`}>Present</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="absent" id={`absent-${employee.id}`} className="text-red-500 border-red-500"/>
                                <Label htmlFor={`absent-${employee.id}`}>Absent</Label>
                            </div>
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="half-day" id={`half-day-${employee.id}`} className="text-yellow-500 border-yellow-500"/>
                                <Label htmlFor={`half-day-${employee.id}`}>Half-day</Label>
                            </div>
                        </RadioGroup>
                    </div>
                ))}
            </div>
             <div className="flex justify-end mt-6">
                <Button size="lg">Save Attendance</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
