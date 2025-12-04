import  PrismaClient  from "@prisma/client";

const prisma = new PrismaClient();

export const getTasks = async (req, res) => {
  try {
    const userId = req.user.id;

    const tasks = await prisma.task.findMany({
      where: { userId },
    });

    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Error fetching tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, status } = req.body;

    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status: status || "pending",
        userId,
      },
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: "Error creating task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { title, description, status } = req.body;

    const existingTask = await prisma.task.findFirst({
      where: {
        id: Number(id),
        userId,
      },
    });

    if (!existingTask) {
      return res
        .status(404)
        .json({ message: "Tarea no encontrada o no pertenece al usuario." });
    }

    const updatedTask = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        status,
      },
    });

    res.json(updatedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ error: "Error updating task" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const existingTask = await prisma.task.findFirst({
      where: {
        id: Number(id),
        userId,
      },
    });

    if (!existingTask) {
      return res
        .status(404)
        .json({ message: "Tarea no encontrada o no pertenece al usuario." });
    }

    await prisma.task.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ error: "Error deleting task" });
  }
};
