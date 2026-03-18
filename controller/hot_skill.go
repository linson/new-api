package controller

import (
	"strconv"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/model"

	"github.com/gin-gonic/gin"
)

// GetAllHotSkills 获取热门技能列表（管理员-分页）
func GetAllHotSkills(c *gin.Context) {
	pageInfo := common.GetPageQuery(c)
	skills, err := model.GetAllHotSkills(pageInfo.GetStartIdx(), pageInfo.GetPageSize())
	if err != nil {
		common.ApiError(c, err)
		return
	}
	total, _ := model.CountHotSkills()
	pageInfo.SetTotal(int(total))
	pageInfo.SetItems(skills)
	common.ApiSuccess(c, pageInfo)
}

// SearchHotSkills 搜索热门技能
func SearchHotSkills(c *gin.Context) {
	keyword := c.Query("keyword")
	pageInfo := common.GetPageQuery(c)
	skills, total, err := model.SearchHotSkills(keyword, pageInfo.GetStartIdx(), pageInfo.GetPageSize())
	if err != nil {
		common.ApiError(c, err)
		return
	}
	pageInfo.SetTotal(int(total))
	pageInfo.SetItems(skills)
	common.ApiSuccess(c, pageInfo)
}

// GetHotSkill 根据ID获取热门技能
func GetHotSkill(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	s, err := model.GetHotSkillByID(id)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, s)
}

// CreateHotSkill 创建热门技能
func CreateHotSkill(c *gin.Context) {
	var s model.HotSkill
	if err := c.ShouldBindJSON(&s); err != nil {
		common.ApiError(c, err)
		return
	}
	if s.Name == "" {
		common.ApiErrorMsg(c, "技能名称不能为空")
		return
	}
	if err := s.Insert(); err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, &s)
}

// UpdateHotSkill 更新热门技能
func UpdateHotSkill(c *gin.Context) {
	var s model.HotSkill
	if err := c.ShouldBindJSON(&s); err != nil {
		common.ApiError(c, err)
		return
	}
	if s.Id == 0 {
		common.ApiErrorMsg(c, "缺少技能 ID")
		return
	}
	if err := s.Update(); err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, &s)
}

// DeleteHotSkill 删除热门技能
func DeleteHotSkill(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	if err := model.DB.Delete(&model.HotSkill{}, id).Error; err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, nil)
}

// GetHotSkillsPublic 获取启用的热门技能（前台展示用）
func GetHotSkillsPublic(c *gin.Context) {
	skills, err := model.GetAllHotSkillsEnabled()
	if err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, skills)
}
