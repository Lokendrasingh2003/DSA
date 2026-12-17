/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    nums.sort((a,b)=>a-b)
    let result = []
    for(let i=0;i<nums.length;i++){
        if(i>0 && nums[i]==nums[i-1]) continue
        let left = i+1 
        let right = nums.length-1 
        let total = 0 
        while(left<right){
            total = nums[left]+nums[right]+nums[i]
            if(total>0){
                right--
            }
            else if(total<0){
                left++
            }
            else{
                  result.push([nums[left],nums[right],nums[i]])
                  left++
                  right--
                  while(nums[left]==nums[left-1] && left<right){
                    left++
                  }
            }
        }
    }
    return result
};