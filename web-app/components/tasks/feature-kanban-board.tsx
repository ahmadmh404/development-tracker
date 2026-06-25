"use client";

import { Task } from "@/types";
import { useEffect, useState } from "react";
import {
  KanbanBoard,
  KanbanCard,
  KanbanCards,
  KanbanHeader,
  KanbanProvider,
} from "../kibo-ui/kanban";
import { Badge } from "../ui/badge";
import { IconCalendarEvent, IconDots } from "@tabler/icons-react";
import { columns, priorityColors, StatusIcon } from "@/lib/data/tasks";
import { formatPriority } from "@/lib/formatters";

type DBTask = Omit<Task, "createdAt">;
type KanbanTask = {
  name: string;
  column: string;
} & DBTask;

interface FeatureKanbanBoardProps {
  tasks: DBTask[];
}

export function FeatureKanbanBoard({ tasks }: FeatureKanbanBoardProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [updatedTasks, setUpdatedTasks] = useState<KanbanTask[]>(
    tasks.map((task) => ({ name: task.title, column: task.status, ...task })),
  );

  function updateTasks(newTAsks: KanbanTask[]) {
    setUpdatedTasks(newTAsks);
  }

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent rendering on the server
  if (!isMounted) return null;

  return (
    <KanbanProvider
      columns={columns}
      data={updatedTasks}
      onDataChange={updateTasks}>
      {(column) => (
        <KanbanBoard
          key={column.id}
          id={column.id}
          className="flex flex-col shrink-0">
          <KanbanHeader>
            <div className="flex items-center gap-2 justify-between">
              <div
                className="flex items-center gap-2 rounded-full bg-muted px-2.5 py-1.5 text-sm font-medium"
                style={{
                  backgroundColor: `${column.color}20`,
                }}>
                <StatusIcon
                  statusId={column.id}
                  style={{ color: column.color }}
                />
                <span
                  className="text-xs font-medium"
                  style={{ color: column.color }}>
                  {column.name}
                </span>
              </div>
              <Badge
                variant="secondary"
                className="rounded-full text-xs p-0 size-7 font-medium bg-background">
                {tasks.length}
              </Badge>
            </div>
          </KanbanHeader>
          <KanbanCards id={column.id}>
            {(task: KanbanTask) => {
              const priorityStyle =
                priorityColors[task.priority] || priorityColors.low;

              return (
                <KanbanCard
                  key={task.id}
                  column={column.id}
                  id={task.id}
                  name={task.name}>
                  <div className="rounded-2xl border border-border/70 bg-background p-4">
                    <div className="flex items-start justify-between mb-4">
                      <Badge
                        className={`${priorityStyle.bg} ${priorityStyle.text} border-0 text-[10px] font-medium capitalize`}>
                        {formatPriority(task.priority)}
                      </Badge>
                      <IconDots className="size-4 text-muted-foreground cursor-pointer hover:text-foreground" />
                    </div>

                    <div className="mb-3">
                      <h3 className="text-xs font-medium mb-2">{task.title}</h3>
                      {/* <div className="flex items-center gap-1.5 text-muted-foreground">
                      <IconCornerDownRight className="size-[18px]" />
                      <span className="text-xs">{task.project}</span>
                    </div> */}
                    </div>

                    {task.dueDate && (
                      <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
                        <IconCalendarEvent className="size-4" />
                        <span className="text-xs">Due date:</span>
                        <span className="text-xs text-foreground">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}

                    {/* <Separator className="mb-4 opacity-60" /> */}

                    {/* <div className="flex items-center justify-between"> */}
                    {/* <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <IconMessage2 className="size-4" />
                        <span className="text-[10px]">{task.comments}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <IconPaperclip className="size-4" />
                        <span className="text-[10px]">{task.attachments}</span>
                      </div>
                    </div> */}

                    {/* <div className="flex -space-x-1.5">
                      {task.assignees.slice(0, 2).map((assignee) => (
                        <Avatar
                          key={assignee.id}
                          className="size-6 border-2 border-card"
                        >
                          <AvatarImage
                            src={assignee.avatar}
                            alt={assignee.name}
                          />
                          <AvatarFallback className="text-[8px]">
                            {assignee.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div> */}
                    {/* </div> */}
                  </div>
                </KanbanCard>
              );
            }}
          </KanbanCards>
        </KanbanBoard>
      )}
    </KanbanProvider>
  );
}
