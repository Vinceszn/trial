
'use client';
import {
  KanbanSquare,
  MessageCircle,
  Settings,
  Share2,
  Github,
  LayoutGrid,
  Bot,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TeamOverview } from './team-overview';
import { TeamManagementTabs } from './team-management-tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useState } from 'react';
import { TeamChat } from './team-chat';
import { CreateTaskDialog } from './create-task-dialog';


const TeamSidebar = ({activeTab, setActiveTab} : {activeTab: string, setActiveTab: (tab: string) => void}) => (
    <aside className="w-64 bg-card/50 p-4 flex flex-col gap-4">
        <h2 className="text-lg font-semibold px-2">Marketing Team</h2>
         <nav className="flex flex-col gap-1">
            <Button variant={activeTab === 'overview' ? 'secondary' : 'ghost'} className="justify-start gap-2" onClick={() => setActiveTab('overview')}>
                <LayoutGrid />
                Overview
            </Button>
            <Button variant={activeTab === 'tasks' ? 'secondary' : 'ghost'} className="justify-start gap-2" onClick={() => setActiveTab('tasks')}>
                <KanbanSquare />
                Tasks
            </Button>
            <Button variant={activeTab === 'chat' ? 'secondary' : 'ghost'} className="justify-start gap-2" onClick={() => setActiveTab('chat')}>
                <MessageCircle />
                Chat
            </Button>
            <Button variant={activeTab === 'integrations' ? 'secondary' : 'ghost'} className="justify-start gap-2" onClick={() => setActiveTab('integrations')}>
                <Github />
                Integrations
            </Button>
            <Button variant={activeTab === 'ai-tools' ? 'secondary' : 'ghost'} className="justify-start gap-2" onClick={() => setActiveTab('ai-tools')}>
                <Bot />
                AI Tools
            </Button>
        </nav>
        <div className="mt-auto">
            <Button variant="ghost" className="justify-start gap-2 w-full">
                <Settings />
                Settings
            </Button>
        </div>
    </aside>
);

const initialKanbanData = {
    todo: {
      title: 'To Do',
      tasks: [
        { id: 'task-1', title: 'Draft initial campaign concepts', priority: 'High' },
        { id: 'task-2', title: 'Research competitor strategies', priority: 'Medium' },
        { id: 'task-3', title: 'Define target audience segments', priority: 'High' },
      ],
    },
    inProgress: {
      title: 'In Progress',
      tasks: [
        { id: 'task-4', title: 'Develop visual identity for the campaign', assignee: 'https://picsum.photos/seed/casey/32/32' },
        { id: 'task-5', title: 'Write copy for social media posts', assignee: 'https://picsum.photos/seed/alex/32/32' },
      ],
    },
    done: {
      title: 'Done',
      tasks: [
        { id: 'task-6', title: 'Finalize project budget' },
        { id: 'task-7', title: 'Secure stakeholders approval for kickoff' },
      ],
    },
};

type Task = {
  id: string;
  title: string;
  priority?: 'High' | 'Medium' | 'Low';
  assignee?: string;
};

type KanbanColumnData = {
  title: string;
  tasks: Task[];
};

type KanbanState = {
  todo: KanbanColumnData;
  inProgress: KanbanColumnData;
  done: KanbanColumnData;
};

type KanbanColumnId = keyof KanbanState;


const KanbanColumn = ({
  title,
  tasks,
  columnId,
  onDragStart,
  onDrop,
  onDragOver,
  children,
}: {
  title: string;
  tasks: Task[];
  columnId: KanbanColumnId;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string, sourceColumnId: KanbanColumnId) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, targetColumnId: KanbanColumnId) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  children?: React.ReactNode;
}) => (
  <div
    className="flex-1"
    onDragOver={onDragOver}
    onDrop={(e) => onDrop(e, columnId)}
  >
    <h3 className="font-semibold text-lg mb-4 px-1 flex items-center justify-between">
      {title}
      {children}
    </h3>
    <div className="space-y-4 bg-muted/40 p-4 rounded-lg h-full min-h-[300px]">
      {tasks.map((task) => (
        <Card
          key={task.id}
          draggable
          onDragStart={(e) => onDragStart(e, task.id, columnId)}
          className="cursor-grab active:cursor-grabbing"
        >
          <CardContent className="p-4 space-y-2">
            <p className="font-medium">{task.title}</p>
            <div className="flex items-center justify-between text-sm">
              {task.priority && (
                <Badge
                  variant={task.priority === 'High' ? 'destructive' : 'secondary'}
                  className="capitalize"
                >
                  {task.priority}
                </Badge>
              )}
              {task.assignee && (
                <Avatar className="h-6 w-6">
                  <AvatarImage src={task.assignee} />
                  <AvatarFallback>{'A'}</AvatarFallback>
                </Avatar>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);


export function TeamWorkspace() {
  const [activeTab, setActiveTab] = useState('overview');
  const [kanbanData, setKanbanData] = useState<KanbanState>(initialKanbanData);

  const handleAddTask = (task: { title: string; priority: 'High' | 'Medium' | 'Low' }) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: task.title,
      priority: task.priority,
    };
    setKanbanData(prevData => ({
        ...prevData,
        todo: {
            ...prevData.todo,
            tasks: [newTask, ...prevData.todo.tasks],
        },
    }));
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string, sourceColumnId: KanbanColumnId) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.setData('sourceColumnId', sourceColumnId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetColumnId: KanbanColumnId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId') as KanbanColumnId;

    if (!taskId || !sourceColumnId || sourceColumnId === targetColumnId) {
      return;
    }

    setKanbanData(prevData => {
      const sourceColumn = { ...prevData[sourceColumnId] };
      const targetColumn = { ...prevData[targetColumnId] };

      const taskToMoveIndex = sourceColumn.tasks.findIndex(t => t.id === taskId);
      if (taskToMoveIndex === -1) return prevData;

      const [taskToMove] = sourceColumn.tasks.splice(taskToMoveIndex, 1);
      
      targetColumn.tasks.push(taskToMove);

      return {
        ...prevData,
        [sourceColumnId]: sourceColumn,
        [targetColumnId]: targetColumn,
      };
    });
  };

  const renderContent = () => {
    switch (activeTab) {
        case 'overview':
            return <TeamOverview />;
        case 'tasks':
             return (
                 <Card>
                    <CardHeader>
                        <CardTitle>Task Board</CardTitle>
                        <CardDescription>
                        Drag and drop tasks to manage your project workflow.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex gap-6 overflow-x-auto">
                        <KanbanColumn
                          columnId="todo"
                          title={kanbanData.todo.title}
                          tasks={kanbanData.todo.tasks}
                          onDragStart={handleDragStart}
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                        >
                            <CreateTaskDialog onAddTask={handleAddTask} />
                        </KanbanColumn>
                        <KanbanColumn
                          columnId="inProgress"
                          title={kanbanData.inProgress.title}
                          tasks={kanbanData.inProgress.tasks}
                          onDragStart={handleDragStart}
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                        />
                        <KanbanColumn
                           columnId="done"
                           title={kanbanData.done.title}
                           tasks={kanbanData.done.tasks}
                           onDragStart={handleDragStart}
                           onDrop={handleDrop}
                           onDragOver={handleDragOver}
                         />
                    </CardContent>
                </Card>
            );
        case 'chat':
            return (
                <TeamChat />
            );
        case 'integrations':
            return (
                 <Card>
                    <CardHeader>
                        <CardTitle>Integrations</CardTitle>
                        <CardDescription>
                        Connect your favorite tools like GitHub and Notion.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className='grid md:grid-cols-2 gap-4'>
                            <Card className='flex flex-col items-center justify-center p-6 text-center'>
                                <Github className='h-12 w-12 mb-4' />
                                <h3 className='font-semibold'>GitHub</h3>
                                <p className='text-sm text-muted-foreground mb-4'>Connect your repositories to track issues and commits.</p>
                                <Button variant="secondary">Connect</Button>
                            </Card>
                            <Card className='flex flex-col items-center justify-center p-6 text-center'>
                                <div className='h-12 w-12 mb-4 flex items-center justify-center'>
                                    <svg className="h-8 w-8" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22.2893 5.31835C22.2893 4.28285 21.4398 3.43335 20.4043 3.43335C19.3688 3.43335 18.5193 4.28285 18.5193 5.31835V22.6817C18.5193 23.7172 19.3688 24.5667 20.4043 24.5667C21.4398 24.5667 22.2893 23.7172 22.2893 22.6817V5.31835Z" fill="currentColor"/>
                                        <path d="M12.8282 3.43332C10.0282 3.43332 7.76152 5.69998 7.76152 8.5V19.5C7.76152 22.3 10.0282 24.5666 12.8282 24.5666C15.6282 24.5666 17.8948 22.3 17.8948 19.5V8.5C17.8948 5.69998 15.6282 3.43332 12.8282 3.43332ZM5.87321 8.49998C5.87321 4.22498 9.29821 0.749983 13.5732 0.749983C17.8482 0.749983 21.2732 4.22498 21.2732 8.49998V19.5C21.2732 23.775 17.8482 27.25 13.5732 27.25C9.29821 27.25 5.87321 23.775 5.87321 19.5V8.49998Z" fill="currentColor"/>
                                    </svg>
                                </div>
                                <h3 className='font-semibold'>Notion</h3>
                                <p className='text-sm text-muted-foreground mb-4'>Sync your documents and notes for seamless access.</p>
                                <Button variant="secondary">Connect</Button>
                            </Card>
                        </div>
                    </CardContent>
                </Card>
            );
        case 'ai-tools':
            return <TeamManagementTabs />;
        default:
            return <TeamOverview />;
    }
  }

  return (
    <div className="flex flex-row gap-6">
       <TeamSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
       <main className="flex-1 space-y-6">
         {renderContent()}
       </main>
    </div>
  );
}

  