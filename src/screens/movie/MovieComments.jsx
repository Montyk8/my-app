import { COMMENTS } from './comments.data'

export function MovieComments() {
 return (
 <div className="mt-10">
  <h1 className="text-2xl font-semibold mb-4">Comments</h1>
  <ul className="space-y-4">
   {COMMENTS.map(comment => (
    <li
      key={comment.id}
      className="bg-neutral-800 p-4 rounded-lg shadow"
    >
      <p className="text-sm text-gray-400 mb-1">{comment.name}</p>
      <p className="text-white text-sm">{comment.text}</p>
    </li>
   ))}
  </ul>
 </div>

 )

} 