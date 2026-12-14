import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  CheckSquare, Plus, Clock, AlertCircle, User,
  Calendar, CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Task {
  id: string;
  title: string;
  guest: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'overdue' | 'completed';
  category: 'travel' | 'wellbeing' | 'documents' | 'follow-up';
}

const tasks: Task[] = [
  { id: '1', title: 'Send pre-departure checklist', guest: 'Sarah Mitchell', dueDate: '2025-01-07', priority: 'high', status: 'pending', category: 'travel' },
  { id: '2', title: 'Confirm visa approval', guest: 'David Park', dueDate: '2025-01-05', priority: 'high', status: 'overdue', category: 'documents' },
  { id: '3', title: 'Schedule wellbeing check-in call', guest: 'Anna Rodriguez', dueDate: '2025-01-08', priority: 'medium', status: 'pending', category: 'wellbeing' },
  { id: '4', title: 'Send integration resources', guest: 'Michael Chen', dueDate: '2025-01-10', priority: 'low', status: 'pending', category: 'follow-up' },
  { id: '5', title: 'Follow up on accommodation feedback', guest: 'Emma Wilson', dueDate: '2025-01-06', priority: 'medium', status: 'overdue', category: 'follow-up' },
];

const priorityConfig = {
  high: { label: 'High', color: 'bg-rose-100 text-rose-700' },
  medium: { label: 'Medium', color: 'bg-amber-100 text-amber-700' },
  low: { label: 'Low', color: 'bg-slate-100 text-slate-600' },
};

const categoryConfig = {
  travel: { color: 'border-blue-300 text-blue-700' },
  wellbeing: { color: 'border-rose-300 text-rose-700' },
  documents: { color: 'border-purple-300 text-purple-700' },
  'follow-up': { color: 'border-emerald-300 text-emerald-700' },
};

export function TasksFollowups() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'overdue'>('all');
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const filteredTasks = tasks.filter(task => {
    if (completedTasks.includes(task.id)) return false;
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const overdueCount = tasks.filter(t => t.status === 'overdue' && !completedTasks.includes(t.id)).length;
  const pendingCount = tasks.filter(t => t.status === 'pending' && !completedTasks.includes(t.id)).length;

  const handleComplete = (taskId: string) => {
    setCompletedTasks([...completedTasks, taskId]);
    toast.success('Task completed!');
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <CheckSquare className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingCount + overdueCount}</p>
                <p className="text-xs text-muted-foreground">Total Tasks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-rose-100">
                <AlertCircle className="h-5 w-5 text-rose-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{overdueCount}</p>
                <p className="text-xs text-muted-foreground">Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedTasks.length}</p>
                <p className="text-xs text-muted-foreground">Completed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex gap-2">
          {(['all', 'pending', 'overdue'] as const).map((f) => (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? 'default' : 'outline'}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === 'overdue' && overdueCount > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 min-w-5">{overdueCount}</Badge>
              )}
            </Button>
          ))}
        </div>
        <Button size="sm" className="gap-2" onClick={() => toast.info('Opening new task form...')}>
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={cn(
              "border-border/50",
              task.status === 'overdue' && "border-l-4 border-l-rose-500"
            )}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox
                    className="mt-1"
                    onCheckedChange={() => handleComplete(task.id)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      <Badge className={cn("text-[10px]", priorityConfig[task.priority].color)}>
                        {priorityConfig[task.priority].label}
                      </Badge>
                      <Badge variant="outline" className={cn("text-[10px]", categoryConfig[task.category].color)}>
                        {task.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {task.guest}
                      </span>
                      <span className={cn(
                        "flex items-center gap-1",
                        task.status === 'overdue' && "text-rose-600"
                      )}>
                        <Calendar className="h-3 w-3" />
                        {new Date(task.dueDate).toLocaleDateString()}
                        {task.status === 'overdue' && ' (Overdue)'}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {filteredTasks.length === 0 && (
          <Card className="border-border/50 p-8 text-center">
            <CheckCircle className="h-12 w-12 mx-auto text-emerald-500 mb-4" />
            <p className="text-muted-foreground">All caught up! No tasks in this category.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
