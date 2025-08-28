import { Button } from "./ui/button"
import { Card, CardContent, CardHeader } from "./ui/card"
import { Textarea } from "./ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"

interface PostFormProps {
  user: {
    name: string
    avatar?: string
  }
}

export function PostForm({ user }: PostFormProps) {
  return (
    <Card className="mb-8">
      <CardHeader className="flex-row gap-4 items-center">
        <Avatar className="w-12 h-12">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold">{user.name}</h3>
        </div>
      </CardHeader>
      <CardContent>
        <form>
          <Textarea
            placeholder="What's on your mind?"
            className="mb-4"
          />
          <div className="flex justify-end">
            <Button>Share</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
