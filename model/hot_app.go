package model

import (
	"github.com/QuantumNous/new-api/common"
)

// HotApp 热门应用，用于展示推荐的应用入口
type HotApp struct {
	Id          int    `json:"id"`
	Name        string `json:"name" gorm:"size:256;not null"`
	Description string `json:"description,omitempty" gorm:"type:text"`
	LinkURL     string `json:"link_url,omitempty" gorm:"type:text"`
	IconURL     string `json:"icon_url,omitempty" gorm:"type:text"`
	SortOrder   int    `json:"sort_order" gorm:"default:0"`
	Status      int    `json:"status" gorm:"default:1"`
	CreatedTime int64  `json:"created_time" gorm:"bigint"`
	UpdatedTime int64  `json:"updated_time" gorm:"bigint"`
}

func (a *HotApp) Insert() error {
	now := common.GetTimestamp()
	a.CreatedTime = now
	a.UpdatedTime = now
	return DB.Create(a).Error
}

func (a *HotApp) Update() error {
	a.UpdatedTime = common.GetTimestamp()
	return DB.Save(a).Error
}

func (a *HotApp) Delete() error {
	return DB.Delete(a).Error
}

func GetHotAppByID(id int) (*HotApp, error) {
	var a HotApp
	err := DB.First(&a, id).Error
	if err != nil {
		return nil, err
	}
	return &a, nil
}

func GetAllHotApps(offset int, limit int) ([]*HotApp, error) {
	var apps []*HotApp
	err := DB.Order("sort_order DESC, id DESC").Offset(offset).Limit(limit).Find(&apps).Error
	return apps, err
}

// GetAllHotAppsEnabled 获取所有启用的热门应用（前台展示用）
func GetAllHotAppsEnabled() ([]*HotApp, error) {
	var apps []*HotApp
	err := DB.Where("status = ?", 1).Order("sort_order DESC, id DESC").Find(&apps).Error
	return apps, err
}

func SearchHotApps(keyword string, offset int, limit int) ([]*HotApp, int64, error) {
	db := DB.Model(&HotApp{})
	if keyword != "" {
		like := "%" + keyword + "%"
		db = db.Where("name LIKE ? OR description LIKE ?", like, like)
	}
	var total int64
	if err := db.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	var apps []*HotApp
	if err := db.Offset(offset).Limit(limit).Order("sort_order DESC, id DESC").Find(&apps).Error; err != nil {
		return nil, 0, err
	}
	return apps, total, nil
}

func CountHotApps() (int64, error) {
	var total int64
	err := DB.Model(&HotApp{}).Count(&total).Error
	return total, err
}

// SeedDefaultHotApps 初始化默认热门应用数据
func SeedDefaultHotApps() error {
	var count int64
	DB.Model(&HotApp{}).Count(&count)
	if count > 0 {
		return nil // 已有数据，跳过初始化
	}

	defaults := []HotApp{
		{
			Name:        "阿里云快速部署 OpenClaw",
			Description: "轻量服务器+算力套餐，快速部署 OpenClaw。通用手机号+验证码注册。",
			LinkURL:     "https://www.aliyun.com/activity/ecs/clawdbot?userCode=zu7esdhe",
			SortOrder:   100,
			Status:      1,
		},
		{
			Name:        "腾讯云快速部署 OpenClaw",
			Description: "轻量服务器+算力套餐，快速部署 OpenClaw。",
			LinkURL:     "https://cloud.tencent.com/act/cps/redirect?redirect=6544&cps_key=41dbb9102edb1e5823c7eb6c0c51ad04&from=console&cps_promotion_id=102426",
			SortOrder:   99,
			Status:      1,
		},
	}

	for _, app := range defaults {
		now := common.GetTimestamp()
		app.CreatedTime = now
		app.UpdatedTime = now
		if err := DB.Create(&app).Error; err != nil {
			return err
		}
	}
	return nil
}
