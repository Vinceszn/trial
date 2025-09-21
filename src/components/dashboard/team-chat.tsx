
'use client';
import {
  Search,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Mic,
  FileUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';

const teams = [
  {
    name: 'Team Alpha',
    status: 'Online',
    avatar: 'TEAM',
    active: true,
  },
  {
    name: 'Project Phoenix',
    status: 'Active 1h ago',
    avatar: 'https://picsum.photos/seed/phoenix/40/40',
  },
  {
    name: 'Marketing Campaign',
    status: 'Active 2d ago',
    avatar: 'https://picsum.photos/seed/marketing/40/40',
  },
  {
    name: 'Design Sprint',
    status: 'Active 1w ago',
    avatar: 'https://picsum.photos/seed/design/40/40',
  },
];

const messages = [
  {
    id: 1,
    author: 'Liam',
    avatar: 'https://picsum.photos/seed/liam-chat/40/40',
    text: "Hey team, just a reminder about the upcoming deadline for the Alpha project. Let's keep the momentum going!",
    isSelf: false,
  },
  {
    id: 2,
    author: 'Sophia',
    avatar: 'https://picsum.photos/seed/sophia-chat/40/40',
    text: "Thanks, Liam! I'm on track with my tasks and will have them ready by the end of the day.",
    isSelf: true,
  },
  {
    id: 3,
    author: 'Ethan',
    avatar: 'https://picsum.photos/seed/ethan-chat/40/40',
    text: "Great to hear, Sophia! I'm also making good progress. Just need to finalize the design mockups.",
    isSelf: false,
  },
  {
    id: 4,
    author: 'Olivia',
    avatar: 'https://picsum.photos/seed/olivia-chat/40/40',
    text: "Sounds good, everyone! I'll be reviewing the mockups and providing feedback tomorrow morning.",
    isSelf: true,
  },
];

export function TeamChat() {
  return (
    <Card className="flex h-[calc(100vh-8rem)]">
      {/* Sidebar with team list */}
      <aside className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
            <div className='flex items-center justify-between mb-4'>
                <h2 className="text-xl font-bold">Tandem</h2>
                <div className='w-3 h-3 rounded-full bg-green-500'></div>
            </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search" className="pl-10 bg-muted border-none" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {teams.map((team) => (
              <Button
                key={team.name}
                variant={team.active ? 'secondary' : 'ghost'}
                className="w-full justify-start h-14"
              >
                <Avatar className="h-10 w-10 mr-4">
                  {team.name === 'Team Alpha' ? (
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {team.avatar}
                    </div>
                  ) : (
                    <AvatarImage src={team.avatar} />
                  )}
                  <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="font-semibold">{team.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {team.status}
                  </p>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Main chat area */}
      <main className="flex-1 flex flex-col">
        <header className="p-4 border-b flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Team Alpha</h3>
            <p className="text-sm text-muted-foreground">
              Project discussions and updates
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Phone />
            </Button>
            <Button variant="ghost" size="icon">
              <Video />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical />
            </Button>
          </div>
        </header>
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 items-end ${
                  message.isSelf ? 'flex-row-reverse' : ''
                }`}
              >
                {!message.isSelf && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.avatar} />
                    <AvatarFallback>
                      {message.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`rounded-lg p-3 max-w-md ${
                    message.isSelf
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  {!message.isSelf && (
                    <p className="font-semibold text-xs mb-1">
                      {message.author}
                    </p>
                  )}
                  <p>{message.text}</p>
                </div>
                {message.isSelf && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.avatar} />
                    <AvatarFallback>
                      {message.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <footer className="p-4 border-t space-y-4">
          <div className="relative">
            <Input placeholder="Type a message..." className="pr-24" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Paperclip />
              </Button>
              <Button variant="ghost" size="icon">
                <Mic />
              </Button>
            </div>
          </div>
          <div className="text-center p-8 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-muted-foreground">
            <FileUp className="h-8 w-8 mb-2" />
            <p className='text-sm'>Drag and drop files here, or <span className='font-semibold text-primary'>browse</span> to upload.</p>
          </div>
        </footer>
      </main>
    </Card>
  );
}
