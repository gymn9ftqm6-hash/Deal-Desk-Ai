import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TimelineTask } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function TaskList({ tasks }: { tasks: TimelineTask[] }) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <Card key={task.id} className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">{task.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{task.description}</p>
            </div>
            <Badge
              tone={task.status === "completed" ? "success" : task.status === "overdue" ? "danger" : "info"}
            >
              {task.status}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>Due {formatDate(task.dueDate)}</span>
            <span className="capitalize">{task.priority} priority</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
