// DISCLOSURE: chattus geepeetus
class Queue {
    #last = Promise.resolve();

    push(fn) {
        // Start this task after the previous task settles.
        const task = this.#last.then(() => fn());

        // Keep the queue moving even if this task rejects.
        this.#last = task.catch(() => { });

        // Return the original promise so the caller gets
        // this task's result/error.
        return task;
    }
}

export default Queue;
