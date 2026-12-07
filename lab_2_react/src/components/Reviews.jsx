import { useEffect, useState } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/21/comments')
      .then((response) => response.json())
      .then((data) => setComments(data))
      .catch(() => setError(true));
  }, []);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md dark:border-slate-700 dark:bg-slate-800 md:col-span-2">
      <h2 className="mb-3 border-b-2 border-slate-800 pb-1 text-2xl font-bold text-slate-800 dark:border-slate-300 dark:text-slate-100">
        Reviews
      </h2>
      {error && <p>Не вдалося завантажити відгуки.</p>}
      <div className="space-y-3">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="rounded-lg border border-slate-200 p-3 dark:border-slate-600"
          >
            <h3 className="font-semibold">{comment.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{comment.email}</p>
            <p className="mt-1">{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;