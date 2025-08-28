import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Card, CardContent, CardHeader } from "./ui/card"

interface WallPostProps {
  author: {
    name: string
    email: string
    location: string
    avatar?: string
  }
  content: string
}

export function WallPost({ author, content }: WallPostProps) {
  return (
    <Card className="mb-4">
      <CardHeader className="flex-row gap-4 items-start">
        <Avatar className="w-12 h-12">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <h3 className="font-semibold">{author.name}</h3>
          <div className="text-sm text-muted-foreground">
            <p>{author.email}</p>
            <p>{author.location}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p>{content}</p>
      </CardContent>
    </Card>
  )
}
