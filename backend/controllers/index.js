const ApiError = require("../utils/ApiError");
const ApiFeatures = require("../utils/ApiFeatures");

exports.createOne = (Model) => async (req, res) => {
  const newDoc = await Model.create(req.body);
  res.status(201).json({ data: newDoc });
};

exports.getOne = (Model, populateOpt) =>
  asyncHandler(async (req, res, next) => {
    let query = Model.findById(req.params.id);

    if (populateOpt) {
      query = query.populate(populateOpt);
    }
    const document = await query;

    if (!document) {
      return next(
        new ApiError(`No document with this id ${req.params.id}`, 404)
      );
    }
    res.status(200).json({ data: document });
  });

exports.getAll =
  (Model, modelName = "") =>
  async (req, res, next) => {
    let filter = {};
    if (req.findObject) {
      filter = req.findObject;
    }

    const apiFeatures = new ApiFeatures(Model.find(filter), req.query)
      .filter()
      .sort()
      .fieldLimiting()
      .search(modelName);

    const { mongooseQuery } = apiFeatures;

    const documents = await mongooseQuery;

    let { docs, paginationResult } = paginate(documents.length, documents, req);

    docs = docs.map((document) => {
      const { password, ...doc } = document._doc;
      return doc;
    });

    res.status(200).json({
      length: docs.length,
      pagination: paginationResult,
      data: docs,
    });
  };

exports.updateOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const document = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!document) {
      return next(new ApiError(`No document with this ${req.params.id}`, 404));
    }

    res.status(200).json({ data: document });
  });

exports.deleteOne = (Model) => async (req, res, next) => {
  const { id } = req.params;

  let find = {};
  if (req.findObject) {
    find = req.findObject;
  }

  const document = await Model.findOneAndDelete({ _id: id, ...find });

  if (!document) {
    return next(new ApiError(`No document with this id ${id}`, 404));
  }

  // if (document.constructor.calcAverageRatingAndQuantity) {
  //   document.constructor.calcAverageRatingAndQuantity(document.product);
  // }

  res.status(204).send();
};

const paginate = (countDocument, documents, req) => {
  const page = req.query.page * 1 || 1;
  const limit = req.query.limit * 1 || 50;
  const skip = (page - 1) * limit;
  const endIndex = page * limit;

  const paginationResult = {};
  paginationResult.currentPage = page;
  paginationResult.limit = limit;
  paginationResult.numberOfPages = Math.ceil(countDocument / limit);
  if (endIndex < countDocument) paginationResult.next = page + 1;
  if (skip > 0) paginationResult.previous = page - 1;

  documents = documents.slice(skip, limit + skip);

  return {
    paginationResult,
    docs: req.query.city
      ? documents.filter((doc) => doc.user.city === req.query.city)
      : documents,
  };
};
