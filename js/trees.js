export function flattenTree(tree) {
  const flattenedTree = [];
  traverseTreeWithoutRecursion(tree, (e) => flattenedTree.push(e));
  return flattenedTree;
}

export function traverseTreeWithoutRecursion(tree, consumer) {
  if (typeof consumer !== "function")
    throw new Error("Cannot traverse the tree without a function.");

  consumer(tree);

  // create a new reference of an array based on the children of the tree
  const children = tree.children.slice();
  // create a placeholder array that will serve to traverse the tree
  const placeholderArray = [];

  while (children.length) {
    // iterate over the current children
    children.forEach((element) => {
      consumer(element);
      if (Array.isArray(element.children))
        element.children.forEach((child) => placeholderArray.push(child));
    });
    goToNextGenerationOfChildren(children, placeholderArray);
  }
}

function goToNextGenerationOfChildren(children, placeholderArray) {
  // reset the current children array to go through the next generation of children
  children.length = 0;
  // add the next level of depth into children array
  placeholderArray.forEach((child) => children.push(child));
  // reset the placeholder array for next iteration
  placeholderArray.length = 0;
}
