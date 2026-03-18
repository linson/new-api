package controller

import (
	"strconv"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/model"

	"github.com/gin-gonic/gin"
)

// GetAllHotApps 获取热门应用列表（管理员-分页）
func GetAllHotApps(c *gin.Context) {
	pageInfo := common.GetPageQuery(c)
	apps, err := model.GetAllHotApps(pageInfo.GetStartIdx(), pageInfo.GetPageSize())
	if err != nil {
		common.ApiError(c, err)
		return
	}
	total, _ := model.CountHotApps()
	pageInfo.SetTotal(int(total))
	pageInfo.SetItems(apps)
	common.ApiSuccess(c, pageInfo)
}

// SearchHotApps 搜索热门应用
func SearchHotApps(c *gin.Context) {
	keyword := c.Query("keyword")
	pageInfo := common.GetPageQuery(c)
	apps, total, err := model.SearchHotApps(keyword, pageInfo.GetStartIdx(), pageInfo.GetPageSize())
	if err != nil {
		common.ApiError(c, err)
		return
	}
	pageInfo.SetTotal(int(total))
	pageInfo.SetItems(apps)
	common.ApiSuccess(c, pageInfo)
}

// GetHotApp 根据ID获取热门应用
func GetHotApp(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	a, err := model.GetHotAppByID(id)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, a)
}

// CreateHotApp 创建热门应用
func CreateHotApp(c *gin.Context) {
	var a model.HotApp
	if err := c.ShouldBindJSON(&a); err != nil {
		common.ApiError(c, err)
		return
	}
	if a.Name == "" {
		common.ApiErrorMsg(c, "应用名称不能为空")
		return
	}
	if err := a.Insert(); err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, &a)
}

// UpdateHotApp 更新热门应用
func UpdateHotApp(c *gin.Context) {
	var a model.HotApp
	if err := c.ShouldBindJSON(&a); err != nil {
		common.ApiError(c, err)
		return
	}
	if a.Id == 0 {
		common.ApiErrorMsg(c, "缺少应用 ID")
		return
	}
	if err := a.Update(); err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, &a)
}

// DeleteHotApp 删除热门应用
func DeleteHotApp(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		common.ApiError(c, err)
		return
	}
	if err := model.DB.Delete(&model.HotApp{}, id).Error; err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, nil)
}

// GetHotAppsPublic 获取启用的热门应用（前台展示用）
func GetHotAppsPublic(c *gin.Context) {
	apps, err := model.GetAllHotAppsEnabled()
	if err != nil {
		common.ApiError(c, err)
		return
	}
	common.ApiSuccess(c, apps)
}
