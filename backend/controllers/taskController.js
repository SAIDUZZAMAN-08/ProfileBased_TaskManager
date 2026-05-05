import db from "../config/db.js";

// GET TASKS
export const getAllTasks = async (req, res) => {
  try {
    let rows;

    if (req.user.role === "admin") {
      [rows] = await db.execute(`
        SELECT * FROM tasks
        ORDER BY created_at DESC
      `);
    } else {
      [rows] = await db.execute(
        `SELECT * FROM tasks
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [req.user.id]
      );
    }

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching tasks"
    });
  }
};

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title, deadline } = req.body;

    await db.execute(
      `INSERT INTO tasks (title,status,deadline,user_id)
       VALUES (?, 'pending', ?, ?)`,
      [title, deadline || null, req.user.id]
    );

    res.status(201).json({
      success: true,
      message: "Task created"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating task"
    });
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, deadline, status } = req.body;

    let result;

    if (req.user.role === "admin") {
      [result] = await db.execute(
        `UPDATE tasks
         SET title=?, deadline=?, status=?
         WHERE id=?`,
        [title, deadline || null, status, id]
      );
    } else {
      [result] = await db.execute(
        `UPDATE tasks
         SET title=?, deadline=?, status=?
         WHERE id=? AND user_id=?`,
        [title, deadline || null, status, id, req.user.id]
      );
    }

    if (result.affectedRows === 0) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    res.json({
      success: true,
      message: "Task updated"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error updating task"
    });
  }
};

// TOGGLE STATUS
export const toggleTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    let result;

    if (req.user.role === "admin") {
      [result] = await db.execute(
        `UPDATE tasks SET status=? WHERE id=?`,
        [status, id]
      );
    } else {
      [result] = await db.execute(
        `UPDATE tasks
         SET status=?
         WHERE id=? AND user_id=?`,
        [status, id, req.user.id]
      );
    }

    res.json({
      success: true,
      message: "Status updated"
    });

  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    let result;

    if (req.user.role === "admin") {
      [result] = await db.execute(
        `DELETE FROM tasks WHERE id=?`,
        [id]
      );
    } else {
      [result] = await db.execute(
        `DELETE FROM tasks
         WHERE id=? AND user_id=?`,
        [id, req.user.id]
      );
    }

    if (result.affectedRows === 0) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    res.json({
      success: true,
      message: "Task deleted"
    });

  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
};