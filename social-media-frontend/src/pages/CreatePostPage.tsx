import { Card } from '../components/ui/Card';
import { CreatePostForm } from '../features/posts/CreatePostForm';

const CreatePostPage = () => {
  return (
    <Card>
      <h2>Create a New Post</h2>
      <CreatePostForm />
    </Card>
  );
};

export default CreatePostPage;