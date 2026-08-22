import models from '../models/index.js';

// @desc    Get user profile
// @route   GET /api/users/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.user.id, {
      attributes: { exclude: ['password', 'resetPasswordToken', 'resetPasswordExpires'] }
    });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/me
// @access  Private
export const updateMe = async (req, res, next) => {
  try {
    const { name, email, profilePhoto, languagePreference } = req.body;
    
    const user = await models.User.findByPk(req.user.id);

    // If updating email, ensure it's not taken by someone else
    if (email && email !== user.email) {
      const existingUser = await models.User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email is already in use' });
      }
    }

    await user.update({
      name: name !== undefined ? name : user.name,
      email: email !== undefined ? email : user.email,
      profilePhoto: profilePhoto !== undefined ? profilePhoto : user.profilePhoto,
      languagePreference: languagePreference !== undefined ? languagePreference : user.languagePreference,
    });

    // Exclude private fields in response
    const updatedUser = user.toJSON();
    delete updatedUser.password;
    delete updatedUser.resetPasswordToken;
    delete updatedUser.resetPasswordExpires;

    res.status(200).json({ success: true, data: updatedUser });
  } catch (error) {
    next(error);
  }
};

// @desc    Get saved destinations
// @route   GET /api/users/me/destinations
// @access  Private
export const getSavedDestinations = async (req, res, next) => {
  try {
    const destinations = await models.SavedDestination.findAll({
      where: { userId: req.user.id },
      include: [{ model: models.City, as: 'city' }],
      order: [['id', 'DESC']]
    });
    
    res.status(200).json({ success: true, count: destinations.length, data: destinations });
  } catch (error) {
    next(error);
  }
};

// @desc    Add saved destination
// @route   POST /api/users/me/destinations
// @access  Private
export const addSavedDestination = async (req, res, next) => {
  try {
    const { cityId } = req.body;
    
    if (!cityId) {
      return res.status(400).json({ success: false, message: 'Please provide a cityId' });
    }

    const city = await models.City.findByPk(cityId);
    if (!city) {
      return res.status(404).json({ success: false, message: 'City not found' });
    }

    const [destination, created] = await models.SavedDestination.findOrCreate({
      where: { userId: req.user.id, cityId },
      defaults: { userId: req.user.id, cityId }
    });

    if (!created) {
      return res.status(400).json({ success: false, message: 'Destination is already saved' });
    }

    // Fetch again to eager-load the city for the response
    const completeDest = await models.SavedDestination.findByPk(destination.id, {
      include: [{ model: models.City, as: 'city' }]
    });

    res.status(201).json({ success: true, data: completeDest });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove saved destination
// @route   DELETE /api/users/me/destinations/:cityId
// @access  Private
export const removeSavedDestination = async (req, res, next) => {
  try {
    const { cityId } = req.params;

    const destination = await models.SavedDestination.findOne({
      where: { userId: req.user.id, cityId }
    });

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Saved destination not found' });
    }

    await destination.destroy();

    res.status(200).json({ success: true, message: 'Destination removed successfully' });
  } catch (error) {
    next(error);
  }
};
