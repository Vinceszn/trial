
'use client';
import {
  KanbanSquare,
  MessageCircle,
  Settings,
  Share2,
  Github,
  LayoutGrid,
  Bot,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TeamOverview } from './team-overview';
import { TeamManagementTabs } from './team-management-tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const TeamSidebar = () => (
    <aside className="w-64 bg-card/50 p-4 flex flex-col gap-4">
        <h2 className="text-lg font-semibold px-2">Marketing Team</h2>
         <nav className="flex flex-col gap-1">
            <Button variant="ghost" className="justify-start gap-2 bg-primary/10 text-primary-foreground">
                <LayoutGrid />
                Overview
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
                <KanbanSquare />
                Tasks
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
                <MessageCircle />
                Chat
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
                <Github />
                Integrations
            </Button>
            <Button variant="ghost" className="justify-start gap-2">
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


export function TeamWorkspace() {
  // This would eventually be driven by the sidebar navigation
  const activeTab = 'overview'; 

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
                        Manage your project tasks with a Kanban-style board.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 flex flex-col items-center justify-center text-center p-12">
                        <KanbanSquare className='h-16 w-16 text-muted-foreground' />
                        <p className="text-muted-foreground">A Kanban board is coming soon to help you manage tasks visually.</p>
                        <Button>Plan Project</Button>
                    </CardContent>
                </Card>
            );
        case 'chat':
            return (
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
       <TeamSidebar />
       <main className="flex-1 space-y-6">
         {renderContent()}
       </main>
    </div>
  );
}
