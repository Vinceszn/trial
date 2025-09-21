
'use client';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Github, KanbanSquare, MessageCircle, Settings, Share2 } from 'lucide-react';
import { TeamManagementTabs } from './team-management-tabs';

export function TeamWorkspace() {
  return (
    <Tabs defaultValue="overview">
      <div className='flex items-center justify-between'>
      <TabsList className="grid grid-cols-5 md:w-[600px]">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="chat">Chat</TabsTrigger>
        <TabsTrigger value="integrations">Integrations</TabsTrigger>
        <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
      </TabsList>
      <div className='flex items-center gap-2'>
        <Button variant="outline"><Share2 className='mr-2 h-4 w-4' /> Share</Button>
        <Button variant="outline" size="icon"><Settings /></Button>
      </div>

      </div>
      <TabsContent value="overview" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Team Overview</CardTitle>
            <CardDescription>
              High-level view of your team's status and progress.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">Overview content coming soon.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="tasks" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Task Board</CardTitle>
            <CardDescription>
              Manage your project tasks with a Kanban-style board.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 flex flex-col items-center justify-center text-center p-12">
            <KanbanSquare className='h-16 w-16 text-muted-foreground' />
            <p className="text-muted-foreground">A Kanban board is coming soon to help you manage tasks visually.</p>
             <Button>Plan Project</Button>
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="chat" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Team Chat</CardTitle>
            <CardDescription>
              Real-time communication with your team members.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 flex flex-col items-center justify-center text-center p-12">
             <MessageCircle className='h-16 w-16 text-muted-foreground' />
            <p className="text-muted-foreground">Real-time chat with file sharing is under development.</p>
            <Button>Start Discussion</Button>
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="integrations" className="mt-6">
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
      </TabsContent>
       <TabsContent value="ai-tools" className="mt-6">
        <TeamManagementTabs />
      </TabsContent>
    </Tabs>
  );
}


