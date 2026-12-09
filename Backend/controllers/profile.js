import User from "../models/user.js";

const interestsAllowed = [
  "☕ Coffee",
  "💃 Dancing",
  "🧘 Meditation",
  "🚶 Walking",
  "📝 Journaling",
  "🎵 Music",
  "📚 Reading",
  "🌿 Nature",
  "💬 Socializing",
  "🎨 Creativity",
];

// Return safe profile information
export const publicProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  goals: user.goals ?? null,
  interests: user.interests ?? [],
});

// Update authenticated user's profile
export async function updateProfile(req, res) {
  try {
    const { name, goals, interests } = req.body ?? {};

    const changes = {};

    // Update name
    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 80
      ) {
        return res.status(400).json({
          message: "Enter a valid name (1–80 characters).",
        });
      }

      changes.name = name.trim();
    }

    // Update wellness goals
    if (goals !== undefined) {
      if (
        !Array.isArray(goals) ||
        goals.length > 50 ||
        goals.some(
          (g) =>
            !g ||
            typeof g.id !== "string" ||
            !g.id.trim() ||
            g.id.length > 100 ||
            typeof g.title !== "string" ||
            !g.title.trim() ||
            g.title.trim().length > 100 ||
            !["stress", "active", "social", "routine"].includes(
              g.icon
            ) ||
            typeof g.completed !== "boolean"
        ) ||
        new Set(goals.map((g) => g.id)).size !== goals.length
      ) {
        return res.status(400).json({
          message: "Invalid goals (maximum 50).",
        });
      }

      changes.goals = goals.map(
        ({ id, title, icon, completed }) => ({
          id,
          title: title.trim(),
          icon,
          completed,
        })
      );
    }

    // Update interests
    if (interests !== undefined) {
      if (
        !Array.isArray(interests) ||
        interests.length > 10 ||
        interests.some(
          (interest) => !interestsAllowed.includes(interest)
        )
      ) {
        return res.status(400).json({
          message: "Invalid interests.",
        });
      }

      changes.interests = [...new Set(interests)];
    }

    if (!Object.keys(changes).length) {
      return res.status(400).json({
        message: "No profile changes supplied.",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: changes },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "Account not found.",
      });
    }

    return res.json({
      user: publicProfile(user),
    });
  } catch (error) {
    console.error("Profile update:", error.message);

    return res.status(500).json({
      message: "Unable to update profile.",
    });
  }
}